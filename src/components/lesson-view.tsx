"use client";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  BookOpen,
  Clock,
  Lightbulb,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import type { Lesson, StudyEvent } from "@/lib/types";
import { sources, questions, courses } from "@/data";
import { latestFor } from "@/lib/progress";
type Props = {
  lesson: Lesson;
  events: StudyEvent[];
  record: (kind: StudyEvent["kind"], target: string, value: string) => void;
  back: () => void;
  practice: () => void;
};
export default function LessonView({
  lesson: l,
  events,
  record,
  back,
  practice,
}: Props) {
  const [show, setShow] = useState(false);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<number[]>([]);
  const done = !!latestFor(events, "read", l.id);
  const saved = latestFor(events, "bookmark", l.id)?.value === "on";
  return (
    <div className="reader">
      <button className="text-button" onClick={back}>
        <ArrowLeft size={17} /> Konulara dön
      </button>
      <div className="reader-heading">
        <span className={`eyebrow ${l.course}`}>{courses[l.course].name}</span>
        <h1>{l.title}</h1>
        <p>{l.subtitle}</p>
        <div className="meta">
          <span>
            <Clock size={15} />
            {l.minutes} dk
          </span>
          <span>
            <BookOpen size={15} />
            {questions.filter((q) => q.lessonId === l.id).length} soru
          </span>
          {l.supplemental && (
            <span className="tag purple">Ek kaynakla tamamlandı</span>
          )}
          <button
            className={`save-button ${saved ? "saved" : ""}`}
            onClick={() => record("bookmark", l.id, saved ? "off" : "on")}
          >
            <Bookmark size={16} />
            {saved ? "Kaydedildi" : "Kaydet"}
          </button>
        </div>
      </div>
      <div className="reader-layout">
        <article className="paper">
          {l.sections.map((s, i) => (
            <section key={s.title}>
              <span className="section-number">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <aside className="callout example">
            <Lightbulb />
            <div>
              <h3>Bir örnekle düşün</h3>
              <p>{l.example}</p>
            </div>
          </aside>
          {l.compare && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Karşılaştır</th>
                    <th>{l.compare.left}</th>
                    <th>{l.compare.right}</th>
                  </tr>
                </thead>
                <tbody>
                  {l.compare.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((v, i) =>
                        i === 0 ? <th key={i}>{v}</th> : <td key={i}>{v}</td>,
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <aside className="callout warning">
            <AlertCircle />
            <div>
              <h3>Burayı karıştırma</h3>
              <p>{l.pitfall}</p>
            </div>
          </aside>
          <section className="written">
            <span className="eyebrow">KENDİ CÜMLELERİNLE</span>
            <h2>{l.written.prompt}</h2>
            <label htmlFor="written-answer" className="sr-only">
              Cevabın
            </label>
            <textarea
              id="written-answer"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Önce notlara bakmadan anlatmayı dene…"
              rows={5}
            />
            <button className="button secondary" onClick={() => setShow(!show)}>
              {show ? "Örnek cevabı gizle" : "Örnek cevapla karşılaştır"}
            </button>
            {show && (
              <div className="model-answer">
                <p>{l.written.answer}</p>
                <h4>Kendini değerlendir</h4>
                {l.written.criteria.map((c, i) => (
                  <label className="checkline" key={c}>
                    <input
                      type="checkbox"
                      checked={checked.includes(i)}
                      onChange={() =>
                        setChecked((v) =>
                          v.includes(i) ? v.filter((x) => x !== i) : [...v, i],
                        )
                      }
                    />
                    {c}
                  </label>
                ))}
                <small>
                  Bu bölüm öz değerlendirme içindir. Yazdığın metne otomatik
                  puan verilmez; metin bu ekrandan ayrılınca silinir.
                </small>
              </div>
            )}
          </section>
          <div className="reader-actions">
            <button
              className={`button ${done ? "secondary" : ""}`}
              onClick={() => record("read", l.id, "done")}
            >
              <Check size={18} />
              {done ? "Konu tamamlandı" : "Konuyu tamamladım"}
            </button>
            <button className="button dark" onClick={practice}>
              Bu konunun sorularını çöz <ArrowRight size={17} />
            </button>
          </div>
        </article>
        <aside className="reader-sidebar">
          <div className="panel">
            <span className="eyebrow">CEBİNDE KALSIN</span>
            <h3>Anahtar kavramlar</h3>
            {l.terms.map((t) => (
              <div className="term" key={t.term}>
                <strong>{t.term}</strong>
                <p>{t.definition}</p>
              </div>
            ))}
          </div>
          <div className="source-box">
            <h3>Bu konu nereden?</h3>
            <p>{l.locator}</p>
            {l.sourceIds.map((id) => {
              const s = sources.find((s) => s.id === id);
              return s ? (
                <div key={id}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.title}
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span>{s.title}</span>
                  )}
                </div>
              ) : null;
            })}
            <small>
              Ders kaynağı adları senin arşivindeki dosyalara referanstır. Ham
              fotoğraflar ve PDF’ler siteye yüklenmedi.
            </small>
          </div>
        </aside>
      </div>
    </div>
  );
}
