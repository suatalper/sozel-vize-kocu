"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  XCircle,
  BookOpen,
  Trophy,
} from "lucide-react";
import type { Question, StudyEvent } from "@/lib/types";
import { lessons } from "@/data";
import { shuffle } from "@/lib/progress";
type Props = {
  items: Question[];
  exam: boolean;
  minutes?: number;
  record: (kind: StudyEvent["kind"], target: string, value: string) => void;
  close: () => void;
  openLesson: (id: string) => void;
};
export default function QuizRunner({
  items,
  exam,
  minutes = 20,
  record,
  close,
  openLesson,
}: Props) {
  const [list] = useState(() =>
    shuffle(items).map((q) => {
      const values = shuffle(q.options.map((text, index) => ({ text, index })));
      return {
        ...q,
        options: values.map((v) => v.text),
        answer: values.findIndex((v) => v.index === q.answer),
      };
    }),
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const [remaining, setRemaining] = useState(minutes * 60);
  const deadline = useRef(Date.now() + minutes * 60000);
  const finished = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const finishRef = useRef<() => void>(() => {});
  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    if (exam)
      for (const q of list) {
        const a = answersRef.current[q.id];
        if (a !== undefined)
          record("attempt", q.id, a === q.answer ? "correct" : "wrong");
      }
    setDone(true);
  };
  finishRef.current = finish;
  useEffect(() => {
    if (!exam || done) return;
    const timer = setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((deadline.current - Date.now()) / 1000),
      );
      setRemaining(left);
      if (left === 0) finishRef.current();
    }, 1000);
    return () => clearInterval(timer);
  }, [exam, done]);
  const q = list[index];
  if (!q)
    return (
      <div className="empty">
        <BookOpen />
        <h2>Bu seçimde soru yok</h2>
        <button className="button" onClick={close}>
          Geri dön
        </button>
      </div>
    );
  const correct = list.filter(
    (q) =>
      (answers[q.id] === q.answer && confirmed[q.id]) ||
      (exam && done && answers[q.id] === q.answer),
  ).length;
  const answered = Object.keys(exam ? answers : confirmed).length;
  const selected = answers[q.id];
  const locked = !!confirmed[q.id];
  function check() {
    if (selected === undefined || locked) return;
    setConfirmed((v) => ({ ...v, [q.id]: true }));
    record("attempt", q.id, selected === q.answer ? "correct" : "wrong");
  }
  if (done)
    return (
      <div className="quiz-shell">
        <div className="result-header">
          <div className="result-icon">
            <Trophy size={34} />
          </div>
          <span className="eyebrow">OTURUM TAMAMLANDI</span>
          <h1>
            {correct === list.length
              ? "Harika bir tur!"
              : "Her soru bir adım ileri."}
          </h1>
          <p>
            {exam
              ? "Denemen bitti. Açıklamaları inceleyip eksik konularına dönebilirsin."
              : "Çalışmanı kaydettik. Yanlışlar defterinden tekrar edebilirsin."}
          </p>
          <div className="result-stats">
            <div>
              <strong>{correct}</strong>
              <span>Doğru</span>
            </div>
            <div>
              <strong>{answered - correct}</strong>
              <span>Yanlış</span>
            </div>
            <div>
              <strong>{list.length - answered}</strong>
              <span>Boş</span>
            </div>
            <div>
              <strong>%{Math.round((correct / list.length) * 100)}</strong>
              <span>Başarı</span>
            </div>
          </div>
          <button className="button" onClick={close}>
            Çalışma alanına dön <ArrowRight size={17} />
          </button>
        </div>
        <h2>Cevapları birlikte inceleyelim</h2>
        {list.map((item, i) => {
          const a = answers[item.id];
          const valid = exam || confirmed[item.id];
          const hit = valid && a === item.answer;
          return (
            <div
              className={`review-item ${hit ? "hit" : "miss"}`}
              key={item.id}
            >
              <div className="review-title">
                {hit ? <CheckCircle2 size={21} /> : <XCircle size={21} />}
                <h3>
                  {i + 1}. {item.prompt}
                </h3>
              </div>
              <p>
                Senin cevabın:{" "}
                <strong>
                  {valid && a !== undefined ? item.options[a] : "Boş"}
                </strong>
              </p>
              <p>
                Doğru cevap: <strong>{item.options[item.answer]}</strong>
              </p>
              <p>{item.explanation}</p>
              <button
                className="text-button"
                onClick={() => openLesson(item.lessonId)}
              >
                <BookOpen size={16} /> İlgili konuya git
              </button>
            </div>
          );
        })}
      </div>
    );
  return (
    <div className="quiz-shell">
      <div className="quiz-top">
        <button className="text-button" onClick={close}>
          <ArrowLeft size={17} /> Çalışma alanına dön
        </button>
        {exam ? (
          <span className={`timer ${remaining < 60 ? "urgent" : ""}`}>
            <Clock size={17} />
            {Math.floor(remaining / 60)}:
            {String(remaining % 60).padStart(2, "0")}
          </span>
        ) : (
          <span className="tag green">Açıklamalı çalışma</span>
        )}
      </div>
      <div className="quiz-progress">
        <span>{exam ? "Sözel deneme" : "Soru pratiği"}</span>
        <strong>
          {index + 1} / {list.length}
        </strong>
      </div>
      <div className="progress-line">
        <i style={{ width: `${((index + 1) / list.length) * 100}%` }} />
      </div>
      <div className="question-card">
        <div className="question-meta">
          <span className="tag">
            {lessons.find((l) => l.id === q.lessonId)?.title}
          </span>
          <span
            className={`tag ${q.origin === "vizeden uyarlama" ? "orange" : ""}`}
          >
            {q.origin === "özgün" ? q.difficulty : "Vizeden uyarlama"}
          </span>
        </div>
        <h1>{q.prompt}</h1>
        <fieldset>
          <legend className="sr-only">Cevap seçenekleri</legend>
          {q.options.map((opt, i) => (
            <label
              className={`option ${selected === i ? "selected" : ""} ${locked && i === q.answer ? "correct" : ""} ${locked && selected === i && i !== q.answer ? "incorrect" : ""}`}
              key={i}
            >
              <input
                type="radio"
                name={q.id}
                value={i}
                checked={selected === i}
                disabled={locked}
                onChange={() => setAnswers((v) => ({ ...v, [q.id]: i }))}
              />
              <span className="option-letter">
                {String.fromCharCode(65 + i)}
              </span>
              <span>{opt}</span>
              {locked && i === q.answer && <Check size={19} />}
            </label>
          ))}
        </fieldset>
        {!exam && locked && (
          <div
            className={`answer-explanation ${selected === q.answer ? "good" : "bad"}`}
            role="status"
          >
            <strong>
              {selected === q.answer
                ? "Doğru cevap!"
                : "Buradan bir şey öğrenelim."}
            </strong>
            <p>{q.explanation}</p>
            <button
              className="text-button"
              onClick={() => openLesson(q.lessonId)}
            >
              <BookOpen size={16} /> Konuyu aç
            </button>
          </div>
        )}
        <div className="question-actions">
          {exam ? (
            <>
              <button
                className="button secondary"
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
              >
                Önceki
              </button>
              <button className="text-button" onClick={finish}>
                Denemeyi bitir
              </button>
              <button
                className="button"
                onClick={() =>
                  index < list.length - 1 ? setIndex(index + 1) : finish()
                }
              >
                {index === list.length - 1 ? "Bitir" : "Sonraki"}
                <ArrowRight size={17} />
              </button>
            </>
          ) : (
            <>
              <span>{answered} cevaplandı</span>
              {!locked ? (
                <>
                  <button
                    className="text-button"
                    onClick={() =>
                      index < list.length - 1 ? setIndex(index + 1) : finish()
                    }
                  >
                    Atla
                  </button>
                  <button
                    className="button"
                    disabled={selected === undefined}
                    onClick={check}
                  >
                    Cevabı kontrol et
                  </button>
                </>
              ) : (
                <button
                  className="button"
                  onClick={() =>
                    index < list.length - 1 ? setIndex(index + 1) : finish()
                  }
                >
                  {index === list.length - 1 ? "Sonuçları gör" : "Sonraki soru"}
                  <ArrowRight size={17} />
                </button>
              )}
            </>
          )}
        </div>
      </div>
      {exam && (
        <>
          <p className="muted">
            Cevap açıklamaları deneme sonunda açılır. Çıkarsan bu denemenin
            gönderilmemiş cevapları kaydedilmez.
          </p>
          <div className="question-dots">
            {list.map((item, i) => (
              <button
                key={item.id}
                aria-label={`${i + 1}. soruya git`}
                aria-current={i === index ? "step" : undefined}
                className={`${answers[item.id] !== undefined ? "answered" : ""} ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
