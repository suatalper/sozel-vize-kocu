"use client";
import { useState } from "react";
import { Cloud, LogOut, RefreshCw, ShieldCheck, Upload } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { useStudy } from "@/lib/use-study";
export default function AccountView({
  study,
}: {
  study: ReturnType<typeof useStudy>;
}) {
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const client = supabase;
    if (!client) return;
    setBusy(true);
    setMessage("");
    try {
      if (study.recovery) {
        const { error } = await client.auth.updateUser({ password });
        if (error) throw error;
        study.setRecovery(false);
        setMessage("Şifren güncellendi.");
      } else if (mode === "reset") {
        const { error } = await client.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        setMessage("Hesap bulunuyorsa şifre yenileme bağlantısı gönderildi.");
      } else if (mode === "signup") {
        const { data, error } = await client.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setMessage(
          data.session
            ? "Hesabın hazır."
            : "E-postandaki doğrulama bağlantısını aç, ardından giriş yap.",
        );
      } else {
        const { error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setMessage("Giriş yapıldı.");
      }
    } catch (error) {
      const text = error instanceof Error ? error.message : "";
      setMessage(
        text.includes("Invalid login")
          ? "E-posta veya şifre doğru değil."
          : text.includes("confirm")
            ? "Önce e-posta adresini doğrula."
            : text.includes("rate")
              ? "Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene."
              : "İşlem tamamlanamadı. Bağlantını, bilgilerini ve e-posta ayarlarını kontrol et.",
      );
    } finally {
      setBusy(false);
      setPassword("");
    }
  }
  async function logout() {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.auth.signOut();
    if (error) setMessage("Çıkış yapılamadı. Tekrar dene.");
    setBusy(false);
  }
  return (
    <div className="account-layout">
      <div className="panel account-panel">
        <div className="big-symbol">
          <Cloud size={30} />
        </div>
        <h2>
          {study.recovery
            ? "Yeni şifreni belirle"
            : study.user
              ? "Çalışmaların seninle gelsin."
              : "Kaldığın yerden, her cihazda."}
        </h2>
        <p>
          Konuların, çözdüğün sorular, kaydettiklerin ve tekrar kartların aynı
          hesapta birleşir.
        </p>
        {!supabase ? (
          <div className="callout warning">
            <Cloud />
            <div>
              <h3>Bulut bağlantısı henüz kurulmadı</h3>
              <p>
                Şu an bu tarayıcıda çalışabilir, ilerlemeni kaydedebilirsin.
                Telefon ve bilgisayar arasında eşitleme için proje sahibinin
                kurulum rehberindeki bulut bağlantısını tamamlaması gerekiyor.
              </p>
            </div>
          </div>
        ) : study.user && !study.recovery ? (
          <>
            <div className="signed-in">
              <ShieldCheck size={21} />
              <div>
                <strong>{study.user.email}</strong>
                <span>{study.status}</span>
              </div>
            </div>
            <div className="account-actions">
              <button className="button" onClick={() => void study.sync()}>
                <RefreshCw size={17} /> Şimdi eşitle
              </button>
              <button
                className="button secondary"
                onClick={() => {
                  study.importGuest();
                  setMessage(
                    "Bu tarayıcıdaki misafir çalışmaları hesabına eklendi.",
                  );
                }}
              >
                <Upload size={17} /> Misafir çalışmalarımı ekle
              </button>
              <button className="text-button" disabled={busy} onClick={logout}>
                <LogOut size={16} /> Çıkış yap
              </button>
            </div>
            <small>
              Misafir kayıtları otomatik aktarılmaz. Ortak kullanılan cihazlarda
              yalnızca sana ait çalışmaları ekle.
            </small>
          </>
        ) : (
          <form onSubmit={submit} className="auth-form">
            {!study.recovery && (
              <div className="segmented">
                <button
                  type="button"
                  className={mode === "login" ? "active" : ""}
                  onClick={() => {
                    setMode("login");
                    setMessage("");
                  }}
                >
                  Giriş yap
                </button>
                <button
                  type="button"
                  className={mode === "signup" ? "active" : ""}
                  onClick={() => {
                    setMode("signup");
                    setMessage("");
                  }}
                >
                  Hesap oluştur
                </button>
              </div>
            )}
            {!study.recovery && (
              <label>
                E-posta
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@eposta.com"
                />
              </label>
            )}
            {(study.recovery || mode !== "reset") && (
              <label>
                {study.recovery ? "Yeni şifre" : "Şifre"}
                <input
                  type="password"
                  autoComplete={
                    mode === "login" && !study.recovery
                      ? "current-password"
                      : "new-password"
                  }
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 8 karakter"
                />
              </label>
            )}
            <button className="button" disabled={busy}>
              {busy
                ? "Lütfen bekle…"
                : study.recovery
                  ? "Şifreyi güncelle"
                  : mode === "signup"
                    ? "Hesap oluştur"
                    : mode === "reset"
                      ? "Yenileme bağlantısı gönder"
                      : "Giriş yap"}
            </button>
            {!study.recovery && (
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setMode("reset");
                  setMessage("");
                }}
              >
                Şifremi unuttum
              </button>
            )}
          </form>
        )}
        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}
      </div>
      <div className="panel">
        <span className="eyebrow">NASIL KAYDEDİLİR?</span>
        <h3>İlerleme güvende kalsın.</h3>
        <div className="term">
          <strong>Misafir olarak</strong>
          <p>
            Kayıtlar bu tarayıcıda tutulur. Tarayıcı verilerini silersen misafir
            geçmişi de silinir.
          </p>
        </div>
        <div className="term">
          <strong>Hesabınla</strong>
          <p>
            Bağlantı kurulduktan sonra çalışmalar buluta gönderilir. Diğer
            cihazda aynı hesapla giriş yapıp eşitleyebilirsin.
          </p>
        </div>
        <div className="term">
          <strong>Bağlantı kesilirse</strong>
          <p>
            Yeni çalışmalar bu cihazda bekler; internet geri geldiğinde yeniden
            eşitlenir. Çalışma sırasında eşitleme durumunu kontrol edebilirsin.
          </p>
        </div>
      </div>
    </div>
  );
}
