"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import type { StudyEvent } from "./types";
import { isEvent, mergeEvents, storageKey } from "./progress";
import { supabase } from "./supabase";
export function readLocal(userId?: string): StudyEvent[] {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey(userId)) || "[]");
    return Array.isArray(raw) ? mergeEvents(raw.filter(isEvent)) : [];
  } catch {
    return [];
  }
}
export function useStudy() {
  const [events, setEvents] = useState<StudyEvent[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("Yükleniyor");
  const [recovery, setRecovery] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const active = useRef<string | undefined>(undefined);
  const current = useRef<StudyEvent[]>([]);
  const syncing = useRef(false);
  const generation = useRef(0);
  const localReady = useRef(false);
  const persist = useCallback((value: StudyEvent[]) => {
    current.current = value;
    setEvents(value);
    try {
      localStorage.setItem(storageKey(active.current), JSON.stringify(value));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, []);
  const sync = useCallback(async () => {
    const client = supabase;
    const userId = active.current;
    if (!client || !userId || syncing.current || !localReady.current) return;
    if (!navigator.onLine) {
      setStatus("Çevrimdışı · bağlantıda eşitlenecek");
      return;
    }
    const gen = generation.current;
    syncing.current = true;
    setStatus("Eşitleniyor…");
    try {
      // Append-only records merge by UUID; a second device cannot overwrite a whole progress document.
      const remote: StudyEvent[] = [];
      let offset = 0;
      while (true) {
        const { data, error } = await client
          .from("study_events")
          .select("id,kind,target,value,at")
          .eq("user_id", userId)
          .order("id")
          .range(offset, offset + 999);
        if (error) throw error;
        remote.push(...(data || []).filter(isEvent));
        if (!data || data.length < 1000) break;
        offset += 1000;
      }
      if (gen !== generation.current) return;
      const ids = new Set(remote.map((e) => e.id));
      const pending = current.current.filter((e) => !ids.has(e.id));
      for (let i = 0; i < pending.length; i += 200) {
        const { error } = await client.from("study_events").upsert(
          pending.slice(i, i + 200).map((e) => ({ ...e, user_id: userId })),
          { onConflict: "id", ignoreDuplicates: true },
        );
        if (error) throw error;
        for (const event of pending.slice(i, i + 200)) ids.add(event.id);
      }
      if (gen !== generation.current) return;
      const merged = mergeEvents(remote, current.current);
      if (merged.length !== current.current.length) persist(merged);
      if (current.current.some((event) => !ids.has(event.id))) {
        setStatus("Yeni çalışmalar eşitleme bekliyor");
        return;
      }
      setStatus(
        "Senkronize · " +
          new Date().toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
      );
    } catch {
      if (gen === generation.current)
        setStatus("Eşitlenemedi · bağlantı ve kurulumu kontrol et");
    } finally {
      syncing.current = false;
    }
  }, [persist]);
  useEffect(() => {
    let alive = true;
    function switchUser(next: User | null) {
      if (!alive) return;
      generation.current++;
      active.current = next?.id;
      current.current = readLocal(next?.id);
      setEvents(current.current);
      localReady.current = true;
      setUser(next);
      setReady(true);
      setStatus(
        next
          ? "Eşitleme bekleniyor"
          : supabase
            ? "Bu cihazda kayıtlı · girişle eşitle"
            : "Bu cihazda kayıtlı · bulut kurulmadı",
      );
    }
    switchUser(null);
    if (!supabase)
      return () => {
        alive = false;
      };
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      if (active.current !== session?.user?.id || event === "INITIAL_SESSION")
        switchUser(session?.user || null);
    });
    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (!ready || !user) return;
    const timer = setTimeout(() => void sync(), 600);
    return () => clearTimeout(timer);
  }, [events, user, ready, sync]);
  useEffect(() => {
    const run = () => void sync();
    window.addEventListener("focus", run);
    window.addEventListener("online", run);
    const timer = setInterval(run, 30000);
    return () => {
      window.removeEventListener("focus", run);
      window.removeEventListener("online", run);
      clearInterval(timer);
    };
  }, [sync]);
  const record = useCallback(
    (kind: StudyEvent["kind"], target: string, value: string) => {
      if (!localReady.current) return;
      const last = current.current.at(-1);
      const stamp = Math.max(Date.now(), last ? Date.parse(last.at) + 1 : 0);
      persist(
        mergeEvents(current.current, [
          {
            id: crypto.randomUUID(),
            kind,
            target,
            value,
            at: new Date(stamp).toISOString(),
          },
        ]),
      );
    },
    [persist],
  );
  const importGuest = useCallback(() => {
    if (active.current) persist(mergeEvents(current.current, readLocal()));
  }, [persist]);
  return {
    events,
    user,
    ready,
    status,
    storageError,
    recovery,
    setRecovery,
    record,
    sync,
    importGuest,
  };
}
