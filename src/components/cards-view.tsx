"use client";
import { useState } from "react";
import { Check, RotateCcw, RotateCw, ArrowRight, Layers } from "lucide-react";
import { cards, lessons } from "@/data";
import { dueAt, shuffle } from "@/lib/progress";
import type { StudyEvent } from "@/lib/types";
type Props = {
  items: typeof cards;
  events: StudyEvent[];
  record: (kind: StudyEvent["kind"], target: string, value: string) => void;
};
export default function CardsView({ items, events, record }: Props) {
  const [dueOnly, setDueOnly] = useState(true);
  const [queue, setQueue] = useState<typeof cards | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const due = items.filter((c) => dueAt(events, "card", c.id) <= Date.now());
  const start = () => {
    setQueue(shuffle(dueOnly ? due : items));
    setIndex(0);
    setFlipped(false);
    setKnown(0);
  };
  if (!queue)
    return (
      <div className="cards-start panel">
        <div className="big-symbol purple">
          <Layers size={32} />
        </div>
        <h2>Bakmadan hatırla.</h2>
        <p>
          Önce kavramı açıklamayı dene. Sonra kartı çevirip cevabını kontrol et.
        </p>
        <div className="segmented">
          <button
            className={dueOnly ? "active" : ""}
            onClick={() => setDueOnly(true)}
          >
            Sırası gelenler · {due.length}
          </button>
          <button
            className={!dueOnly ? "active" : ""}
            onClick={() => setDueOnly(false)}
          >
            Tüm kartlar · {items.length}
          </button>
        </div>
        <button
          className="button"
          disabled={!(dueOnly ? due : items).length}
          onClick={start}
        >
          Kartları başlat <ArrowRight size={17} />
        </button>
        {due.length === 0 && (
          <p className="muted">
            Bugünkü kartların tamamlandı. Tüm kartlarla tekrar çalışabilirsin.
          </p>
        )}
        <small>
          Bildiğin kartlar 1, 3, 7, 14 ve 30 gün sonra tekrar gelir.
          Zorlandıkların hemen tekrar edilebilir.
        </small>
      </div>
    );
  const card = queue[index];
  if (!card)
    return (
      <div className="empty panel">
        <Check size={38} />
        <h2>Bir tekrar daha tamam!</h2>
        <p>
          {queue.length} kartın {known} tanesini hatırladığını işaretledin.
        </p>
        <button className="button" onClick={() => setQueue(null)}>
          Tekrar alanına dön
        </button>
      </div>
    );
  function rate(value: string) {
    record("card", card.id, value);
    if (value === "correct") setKnown((n) => n + 1);
    setIndex((i) => i + 1);
    setFlipped(false);
  }
  return (
    <div className="flashcard-shell">
      <div className="quiz-progress">
        <span>Aktif hatırlama</span>
        <strong>
          {index + 1} / {queue.length}
        </strong>
      </div>
      <button
        className={`flashcard ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
        aria-label={flipped ? "Kavrama dön" : "Cevabı göster"}
      >
        <span className="eyebrow">
          {lessons.find((l) => l.id === card.lessonId)?.title}
        </span>
        <span className="flashcard-label">
          {flipped ? "AÇIKLAMA" : "BU KAVRAMI ANLAT"}
        </span>
        <strong>{flipped ? card.definition : card.term}</strong>
        <span className="flip-hint">
          <RotateCw size={16} />{" "}
          {flipped ? "Kavrama dönmek için dokun" : "Cevabı görmek için dokun"}
        </span>
      </button>
      {flipped ? (
        <div className="rating-buttons">
          <button className="button secondary" onClick={() => rate("wrong")}>
            <RotateCcw size={17} /> Tekrar etmeliyim
          </button>
          <button className="button" onClick={() => rate("correct")}>
            <Check size={17} /> Hatırladım
          </button>
        </div>
      ) : (
        <p className="muted center">
          Cevabı görmeden önce birkaç saniye kendine süre ver.
        </p>
      )}
      <button className="text-button" onClick={() => setQueue(null)}>
        Oturumu kapat
      </button>
    </div>
  );
}
