"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Cloud,
  FileQuestion,
  GraduationCap,
  House,
  Layers,
  LibraryBig,
  Search,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  X,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import {
  lessons,
  questions,
  cards,
  courses,
  sources,
  scopeNotes,
} from "@/data";
import type { Course, Question } from "@/lib/types";
import { dueAt, latestAttempts, latestFor, shuffle } from "@/lib/progress";
import { useStudy } from "@/lib/use-study";
import LessonView from "./lesson-view";
import QuizRunner from "./quiz-runner";
import CardsView from "./cards-view";
import AccountView from "./account-view";
type View =
  | "home"
  | "lessons"
  | "practice"
  | "exam"
  | "mistakes"
  | "cards"
  | "sources"
  | "account";
const nav = [
  { id: "home", title: "Çalışma alanım", icon: House },
  { id: "lessons", title: "Konuları öğren", icon: BookOpen },
  { id: "practice", title: "Soru çöz", icon: FileQuestion },
  { id: "exam", title: "Deneme sınavı", icon: Target },
  { id: "cards", title: "Tekrar kartları", icon: Layers },
  { id: "mistakes", title: "Yanlışlar defterim", icon: RotateCcw },
  { id: "sources", title: "Kaynaklar ve kapsam", icon: LibraryBig },
] as const;
const headings: Record<View, [string, string]> = {
  home: [
    "Bugün bir adım daha.",
    "Öğren, kendini sına, eksiklerini birlikte tamamlayalım.",
  ],
  lessons: [
    "Anlayarak ilerle.",
    "Kısa anlatımlar, örnekler ve kendi cümlelerinle cevaplayacağın sorular.",
  ],
  practice: [
    "Bilgini pratiğe dök.",
    "Her cevaptan sonra nedenini öğren. Yanlış yaptığın konuya hemen dön.",
  ],
  exam: [
    "Vizeye bir prova.",
    "Süreni yönet, cevaplarını seç; açıklamaları deneme sonunda gör.",
  ],
  mistakes: [
    "Yanlışların, yol haritan.",
    "Son cevabında zorlandığın soruları yeniden çalış.",
  ],
  cards: [
    "Bilgiyi taze tut.",
    "Okumadan önce hatırlamaya çalış. Zorlandığın kartlara daha sık dön.",
  ],
  sources: [
    "Neye çalıştığını bil.",
    "Ders arşivin, tamamlayıcı kaynaklar ve kapsamla ilgili açık notlar.",
  ],
  account: [
    "Çalışmalarını yanında taşı.",
    "Telefonunda ve bilgisayarında aynı hesapla devam et.",
  ],
};
export default function StudyApp() {
  const study = useStudy();
  const [view, setView] = useState<View>("home");
  const [course, setCourse] = useState<Course | "all">("all");
  const [search, setSearch] = useState("");
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<{
    items: Question[];
    exam: boolean;
    minutes: number;
    sessionId: number;
  } | null>(null);
  const [topic, setTopic] = useState("all");
  const [origin, setOrigin] = useState("all");
  const [count, setCount] = useState(10);
  const [savedOnly, setSavedOnly] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (study.recovery) {
      setView("account");
      setLessonId(null);
      setQuiz(null);
    }
  }, [study.recovery]);
  function go(next: View) {
    setView(next);
    setLessonId(null);
    setQuiz(null);
    setSearch("");
    setTopic("all");
    mainRef.current?.scrollTo({ top: 0, behavior: "instant" });
    window.scrollTo({ top: 0 });
  }
  function openLesson(id: string) {
    setLessonId(id);
    setQuiz(null);
    mainRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }
  function start(items: Question[], exam = false) {
    setQuiz({
      items: shuffle(items).slice(0, count),
      exam,
      minutes: Math.max(5, Math.ceil(Math.min(count, items.length) * 1.5)),
      sessionId: Date.now(),
    });
    setLessonId(null);
    window.scrollTo({ top: 0 });
  }
  const filtered = lessons.filter(
    (l) =>
      (course === "all" || l.course === course) &&
      (!search ||
        `${l.title} ${l.subtitle} ${l.terms.map((t) => t.term).join(" ")}`
          .toLocaleLowerCase("tr")
          .includes(search.toLocaleLowerCase("tr"))) &&
      (!savedOnly || latestFor(study.events, "bookmark", l.id)?.value === "on"),
  );
  const courseLessons = lessons.filter(
    (l) => course === "all" || l.course === course,
  );
  const ids = new Set(courseLessons.map((l) => l.id));
  const courseQuestions = questions.filter((q) => ids.has(q.lessonId));
  const latest = latestAttempts(study.events);
  const wrong = courseQuestions.filter(
    (q) => latest.get(q.id)?.value === "wrong",
  );
  const solved = courseQuestions.filter((q) => latest.has(q.id));
  const right = solved.filter((q) => latest.get(q.id)?.value === "correct");
  const read = courseLessons.filter((l) =>
    latestFor(study.events, "read", l.id),
  );
  const due = courseQuestions.filter(
    (q) =>
      latest.has(q.id) && dueAt(study.events, "attempt", q.id) <= Date.now(),
  );
  const activeLesson = lessons.find((l) => l.id === lessonId);
  const resume =
    courseLessons.find((l) => !latestFor(study.events, "read", l.id)) ||
    courseLessons[0];
  const pool = courseQuestions.filter(
    (q) =>
      (topic === "all" || q.lessonId === topic) &&
      (origin === "all" || q.origin === origin),
  );
  const visibleCards = cards.filter((c) => ids.has(c.lessonId));
  const progress = Math.round(
    (read.length / Math.max(1, courseLessons.length)) * 100,
  );
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        İçeriğe geç
      </a>
      <aside className="sidebar">
        <button
          className="brand"
          onClick={() => go("home")}
          aria-label="Sözel ana sayfa"
        >
          <span className="brand-icon">
            <BookOpen size={25} />
          </span>
          <span>
            sözel<span className="brand-dot">.</span>
            <small>VİZE ÇALIŞMA KOÇUN</small>
          </span>
        </button>
        <div className="sidebar-caption">ÇALIŞMA ALANIN</div>
        <nav aria-label="Ana gezinme">
          {nav.map((n) => (
            <button
              className={view === n.id && !activeLesson ? "active" : ""}
              onClick={() => go(n.id)}
              key={n.id}
            >
              <n.icon size={19} />
              <span>{n.title}</span>
              {n.id === "mistakes" && wrong.length > 0 && (
                <span className="nav-count">{wrong.length}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-note">
          <Sparkles size={20} />
          <strong>Küçük adımlar, kalıcı bilgi.</strong>
          <p>
            Bir konu öğren.
            <br />
            Birkaç soru çöz.
            <br />
            Yarın tekrar hatırla.
          </p>
        </div>
        <button
          className={`sidebar-account ${view === "account" ? "active" : ""}`}
          onClick={() => go("account")}
        >
          <span className="avatar">
            <UserRound size={19} />
          </span>
          <span>
            <strong>{study.user ? "Hesabım" : "Misafir çalışma"}</strong>
            <small>
              {study.user
                ? "Cihazlar arasında devam et"
                : "Bu tarayıcıda kaydedilir"}
            </small>
          </span>
          <ChevronRight size={16} />
        </button>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            Çalışma alanım <ChevronRight size={14} />
            <strong>
              {activeLesson
                ? "Konu anlatımı"
                : nav.find((n) => n.id === view)?.title || "Hesabım"}
            </strong>
          </div>
          <button className="sync-indicator" onClick={() => go("account")}>
            <Cloud size={16} />
            <span>{study.status}</span>
          </button>
          <span className="top-badge">
            <GraduationCap size={17} /> Sözel vize hazırlığı
          </span>
        </header>
        <main id="main" ref={mainRef}>
          {!study.ready ? (
            <div className="empty">Çalışma alanın hazırlanıyor…</div>
          ) : (
            <>
              {study.storageError && (
                <div role="alert" className="notice">
                  Tarayıcıya kayıt yapılamadı. Cihaz depolamasını kontrol et; bu
                  oturumdaki ilerlemeni kaybetmemek için sayfayı kapatma.
                </div>
              )}
              {quiz ? (
                <QuizRunner
                  key={quiz.sessionId}
                  items={quiz.items}
                  exam={quiz.exam}
                  minutes={quiz.minutes}
                  record={study.record}
                  close={() => setQuiz(null)}
                  openLesson={openLesson}
                />
              ) : activeLesson ? (
                <LessonView
                  key={activeLesson.id}
                  lesson={activeLesson}
                  events={study.events}
                  record={study.record}
                  back={() => {
                    setLessonId(null);
                    setView("lessons");
                  }}
                  practice={() => {
                    const list = questions.filter(
                      (q) => q.lessonId === activeLesson.id,
                    );
                    setQuiz({
                      items: list,
                      exam: false,
                      minutes: 20,
                      sessionId: Date.now(),
                    });
                    setLessonId(null);
                  }}
                />
              ) : (
                <>
                  <div className="page-heading">
                    <div>
                      <span className="eyebrow">
                        {view === "home"
                          ? "SANA ÖZEL ÇALIŞMA ALANI"
                          : "SÖZEL VİZE KOÇUN"}
                      </span>
                      <h1>{headings[view][0]}</h1>
                      <p>{headings[view][1]}</p>
                    </div>
                    {view === "home" && (
                      <div className="date-chip">
                        <span>HEDEFİN</span>
                        <strong>Vizeye hazır olmak</strong>
                        <CheckCircle2 size={18} />
                      </div>
                    )}
                  </div>
                  {!["sources", "account"].includes(view) && (
                    <div className="filter-row">
                      <div className="course-tabs" aria-label="Ders filtresi">
                        <button
                          className={course === "all" ? "active" : ""}
                          onClick={() => {
                            setCourse("all");
                            setTopic("all");
                          }}
                        >
                          Tüm dersler
                        </button>
                        {(Object.keys(courses) as Course[]).map((c) => (
                          <button
                            className={course === c ? "active" : ""}
                            key={c}
                            onClick={() => {
                              setCourse(c);
                              setTopic("all");
                            }}
                          >
                            <i className={`course-dot ${c}`} />
                            {courses[c].short}
                          </button>
                        ))}
                      </div>
                      {view === "lessons" && (
                        <label className="search">
                          <Search size={17} />
                          <input
                            aria-label="Konu veya kavram ara"
                            placeholder="Konu veya kavram ara…"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                          />
                          {search && (
                            <button
                              aria-label="Aramayı temizle"
                              onClick={() => setSearch("")}
                            >
                              <X size={15} />
                            </button>
                          )}
                        </label>
                      )}
                    </div>
                  )}
                  {view === "home" && (
                    <>
                      <section className="hero">
                        <div className="hero-copy">
                          <span className="hero-label">
                            <span /> ÖĞRENMEYE DEVAM ET
                          </span>
                          <h2>
                            Bilgiyi ezberleme.
                            <br />
                            <em>Anla, hatırla, uygula.</em>
                          </h2>
                          <p>
                            Notlarından hazırlanan konularla öğren,
                            <br className="desktop-break" /> açıklamalı
                            sorularla kendini sına.
                          </p>
                          <button
                            className="button"
                            onClick={() => openLesson(resume.id)}
                          >
                            {read.length
                              ? "Kaldığım yerden devam et"
                              : "İlk konuyla başla"}
                            <ArrowRight size={18} />
                          </button>
                          <span className="hero-footnote">
                            Sadece sözel konular · Kendi hızında ilerle
                          </span>
                        </div>
                        <div className="hero-art" aria-hidden="true">
                          <div className="orbit orbit-one" />
                          <div className="orbit orbit-two" />
                          <div className="art-card art-card-back">
                            <span>ÖĞREN</span>
                            <BookOpen size={45} />
                            <i />
                            <i />
                          </div>
                          <div className="art-card art-card-front">
                            <div className="art-check">
                              <Check size={23} />
                            </div>
                            <strong>
                              Bir kavram daha
                              <br />
                              yerine oturdu.
                            </strong>
                            <div className="mini-progress">
                              <i />
                            </div>
                            <span>Her tekrar biraz daha kalıcı.</span>
                          </div>
                          <div className="spark spark-one">✦</div>
                          <div className="spark spark-two">✧</div>
                        </div>
                      </section>
                      <section className="stat-grid" aria-label="İlerlemen">
                        <Stat
                          icon={BookOpen}
                          value={`${read.length}/${courseLessons.length}`}
                          label="Tamamlanan konu"
                          tone="orange"
                        />
                        <Stat
                          icon={FileQuestion}
                          value={solved.length}
                          label="Çözülen farklı soru"
                          tone="purple"
                        />
                        <Stat
                          icon={ChartNoAxesCombined}
                          value={
                            solved.length
                              ? `%${Math.round((right.length / solved.length) * 100)}`
                              : "—"
                          }
                          label="Son cevaplarda başarı"
                          tone="green"
                        />
                        <Stat
                          icon={RotateCcw}
                          value={wrong.length}
                          label="Tekrar bekleyen yanlış"
                          tone="pink"
                        />
                      </section>
                      <div className="section-title">
                        <div>
                          <h2>Derslerin</h2>
                          <p>İki ders, tek çalışma alanı.</p>
                        </div>
                        <button
                          className="text-button"
                          onClick={() => go("lessons")}
                        >
                          Tüm konular <ArrowRight size={16} />
                        </button>
                      </div>
                      <div className="course-grid">
                        {(Object.keys(courses) as Course[])
                          .filter((c) => course === "all" || course === c)
                          .map((c) => {
                            const ls = lessons.filter((l) => l.course === c);
                            const completed = ls.filter((l) =>
                              latestFor(study.events, "read", l.id),
                            ).length;
                            return (
                              <button
                                key={c}
                                className={`course-card ${c}`}
                                onClick={() => {
                                  go("lessons");
                                  setCourse(c);
                                }}
                              >
                                <div className="course-card-top">
                                  <span className="course-icon">
                                    {c === "ekonomi" ? (
                                      <ChartNoAxesCombined size={26} />
                                    ) : (
                                      <LibraryBig size={26} />
                                    )}
                                  </span>
                                  <span className="tag">Vize · Sözel</span>
                                  <ArrowUpRight size={19} />
                                </div>
                                <h3>{courses[c].name}</h3>
                                <p>{courses[c].description}</p>
                                <div className="course-card-meta">
                                  <span>{ls.length} konu</span>
                                  <span>
                                    {
                                      questions.filter((q) =>
                                        ls.some((l) => l.id === q.lessonId),
                                      ).length
                                    }{" "}
                                    soru
                                  </span>
                                </div>
                                <div className="progress-line">
                                  <i
                                    style={{
                                      width: `${(completed / ls.length) * 100}%`,
                                    }}
                                  />
                                </div>
                                <div className="course-card-bottom">
                                  <span>
                                    {completed} / {ls.length} konu tamamlandı
                                  </span>
                                  <strong>
                                    Çalışmaya başla <ArrowRight size={15} />
                                  </strong>
                                </div>
                              </button>
                            );
                          })}
                      </div>
                      <div className="dashboard-bottom">
                        <section className="panel next-panel">
                          <span className="eyebrow">BUGÜNKÜ KÜÇÜK ADIMIN</span>
                          <h3>
                            {wrong.length
                              ? "Zorlandığın sorulara bir tur daha."
                              : due.length
                                ? "Hatırladıklarını yeniden sına."
                                : "Bir konuyu öğren, hemen uygula."}
                          </h3>
                          <p>
                            {wrong.length
                              ? `${wrong.length} yanlış sorunun açıklamasını inceleyip yeniden çözebilirsin.`
                              : due.length
                                ? `${due.length} sorunun tekrar zamanı geldi.`
                                : `${resume.title} konusuyla başlayabilirsin.`}
                          </p>
                          <button
                            className="text-button"
                            onClick={() =>
                              wrong.length
                                ? start(wrong)
                                : due.length
                                  ? start(due)
                                  : openLesson(resume.id)
                            }
                          >
                            {wrong.length || due.length
                              ? "Tekrara başla"
                              : "Konuyu aç"}
                            <ArrowRight size={16} />
                          </button>
                        </section>
                        <section className="panel progress-panel">
                          <div>
                            <span className="eyebrow">YOLUN NERESİNDESİN?</span>
                            <h3>Biriken küçük adımlar.</h3>
                            <p>
                              {progress === 100
                                ? "Tüm konuları tamamladın. Sıra pekiştirmede."
                                : `${courseLessons.length - read.length} konu seni bekliyor.`}
                            </p>
                          </div>
                          <div
                            className="progress-ring"
                            style={{
                              background: `conic-gradient(var(--orange) ${progress * 3.6}deg,#efebe5 0)`,
                            }}
                          >
                            <span>
                              <strong>%{progress}</strong>
                              <small>tamamlandı</small>
                            </span>
                          </div>
                        </section>
                      </div>
                      <div className="scope-hint">
                        <ShieldIcon />
                        <span>
                          İçerikler ders arşivine dayanır. Eksik başlıklar
                          kaynaklarıyla tamamlandı.
                        </span>
                        <button onClick={() => go("sources")}>
                          Kapsamı incele <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </>
                  )}
                  {view === "lessons" && (
                    <>
                      <div className="list-toolbar">
                        <span>{filtered.length} konu</span>
                        <button
                          className={`text-button ${savedOnly ? "accent" : ""}`}
                          onClick={() => setSavedOnly(!savedOnly)}
                        >
                          <Bookmark size={16} />
                          {savedOnly
                            ? "Kaydettiklerim gösteriliyor"
                            : "Sadece kaydettiklerim"}
                        </button>
                      </div>
                      <div className="lesson-grid">
                        {filtered.map((l) => {
                          const done = latestFor(study.events, "read", l.id);
                          return (
                            <button
                              className="lesson-card panel"
                              onClick={() => openLesson(l.id)}
                              key={l.id}
                            >
                              <div className="lesson-card-meta">
                                <span
                                  className={`tag ${l.course === "ekonomi" ? "orange" : "purple"}`}
                                >
                                  {courses[l.course].short}
                                </span>
                                {done && (
                                  <span className="tag green">
                                    <Check size={12} /> Tamamlandı
                                  </span>
                                )}
                              </div>
                              <h2>{l.title}</h2>
                              <p>{l.subtitle}</p>
                              {l.supplemental && (
                                <span className="supplement-label">
                                  Ek kaynakla tamamlandı
                                </span>
                              )}
                              <div className="lesson-card-bottom">
                                <span>
                                  {l.minutes} dk ·{" "}
                                  {
                                    questions.filter((q) => q.lessonId === l.id)
                                      .length
                                  }{" "}
                                  soru
                                </span>
                                <ArrowUpRight size={19} />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {!filtered.length && (
                        <Empty
                          title="Bu seçimde konu bulunamadı"
                          text="Aramayı veya kaydedilenler filtresini değiştirebilirsin."
                        />
                      )}
                    </>
                  )}
                  {(view === "practice" || view === "exam") && (
                    <div className="setup-layout">
                      <section className="panel setup-panel">
                        <div
                          className={`big-symbol ${view === "exam" ? "purple" : ""}`}
                        >
                          {view === "exam" ? (
                            <Target size={30} />
                          ) : (
                            <FileQuestion size={30} />
                          )}
                        </div>
                        <h2>
                          {view === "exam"
                            ? "Kendi denemeni oluştur."
                            : "Nasıl çalışmak istersin?"}
                        </h2>
                        <p>
                          {view === "exam"
                            ? "Cevaplarını sona kadar değiştirebilirsin. Süre dolunca deneme otomatik tamamlanır."
                            : "Konunu seç, soruları çöz ve her cevabın açıklamasını öğren."}
                        </p>
                        <label>
                          Konu
                          <select
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                          >
                            <option value="all">
                              Seçili derslerin tüm konuları
                            </option>
                            {courseLessons.map((l) => (
                              <option value={l.id} key={l.id}>
                                {l.title}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label>
                          Soru kaynağı
                          <select
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                          >
                            <option value="all">Tüm sorular</option>
                            <option value="özgün">
                              Özgün çalışma soruları
                            </option>
                            <option value="vizeden uyarlama">
                              Mevcut vizeden uyarlananlar
                            </option>
                          </select>
                        </label>
                        <label>
                          Soru sayısı
                          <select
                            value={count}
                            onChange={(e) => setCount(Number(e.target.value))}
                          >
                            {[5, 10, 20, 30, 99].map((n) => (
                              <option value={n} key={n}>
                                {n === 99 ? "Tüm uygun sorular" : `${n} soru`}
                              </option>
                            ))}
                          </select>
                        </label>
                        <div className="setup-summary">
                          <span>{Math.min(count, pool.length)} soru hazır</span>
                          {view === "exam" && (
                            <span>
                              ~
                              {Math.max(
                                5,
                                Math.ceil(Math.min(count, pool.length) * 1.5),
                              )}{" "}
                              dakika
                            </span>
                          )}
                        </div>
                        <button
                          className="button"
                          disabled={!pool.length}
                          onClick={() => start(pool, view === "exam")}
                        >
                          {view === "exam"
                            ? "Denemeyi başlat"
                            : "Soruları çözmeye başla"}
                          <ArrowRight size={18} />
                        </button>
                        {!pool.length && (
                          <p role="status" className="muted">
                            Bu ders/kaynak seçiminde soru yok. Filtreyi
                            değiştirebilirsin.
                          </p>
                        )}
                      </section>
                      <aside className="panel tips-panel">
                        <span className="eyebrow">ÇALIŞMA İPUCU</span>
                        <h3>
                          {view === "exam"
                            ? "Sonuca bak, nedenini öğren."
                            : "Cevabın nedenini de öğren."}
                        </h3>
                        <p>
                          {view === "exam"
                            ? "Doğru, yanlış ve boş cevaplarını sonunda birlikte görürsün. Yanlışların tekrar listene eklenir."
                            : "Bir soruyu bildiğinde bile açıklamayı oku. Benzer kavramları ayırmak, sözel sınavlarda fark yaratır."}
                        </p>
                        <div className="term">
                          <strong>Kaynağı açık</strong>
                          <p>
                            Vizeden uyarlanan ve yeni hazırlanan sorular ayrı
                            etiketlenir.
                          </p>
                        </div>
                        <div className="term">
                          <strong>Sayısal işlem yok</strong>
                          <p>
                            Faiz ve nakit akışı dahil bütün sorular kavram ve
                            yorum üzerinedir.
                          </p>
                        </div>
                        <div className="term">
                          <strong>Klasik sorular da var</strong>
                          <p>
                            Konu anlatımlarının sonunda kendi cevabını yazıp
                            örnek cevapla karşılaştırabilirsin.
                          </p>
                        </div>
                      </aside>
                    </div>
                  )}
                  {view === "mistakes" &&
                    (wrong.length ? (
                      <>
                        <div className="mistakes-banner">
                          <div>
                            <strong>
                              {wrong.length} soruya yeniden bakalım.
                            </strong>
                            <p>
                              Doğru çözdüğün sorular bu listeden çıkar; geçmişin
                              kaybolmaz.
                            </p>
                          </div>
                          <button
                            className="button"
                            onClick={() => start(wrong)}
                          >
                            Yanlışları çöz <ArrowRight size={17} />
                          </button>
                        </div>
                        {wrong.map((q) => (
                          <div className="panel wrong-item" key={q.id}>
                            <div>
                              <span className="eyebrow">
                                {
                                  lessons.find((l) => l.id === q.lessonId)
                                    ?.title
                                }
                              </span>
                              <h3>{q.prompt}</h3>
                              <p>{q.explanation}</p>
                            </div>
                            <button
                              className="text-button"
                              onClick={() => openLesson(q.lessonId)}
                            >
                              Konuyu aç <ArrowUpRight size={17} />
                            </button>
                          </div>
                        ))}
                      </>
                    ) : (
                      <Empty
                        title="Burada şimdilik yanlış yok."
                        text="Soru çözdükçe zorlandıkların burada toplanacak."
                        action={() => go("practice")}
                        actionText="Soru çözmeye başla"
                      />
                    ))}
                  {view === "cards" && (
                    <CardsView
                      key={course}
                      items={visibleCards}
                      events={study.events}
                      record={study.record}
                    />
                  )}
                  {view === "sources" && (
                    <>
                      <div className="source-overview">
                        <div className="panel">
                          <strong>4</strong>
                          <span>PDF sunum</span>
                        </div>
                        <div className="panel">
                          <strong>41</strong>
                          <span>Ders notu fotoğrafı</span>
                        </div>
                        <div className="panel">
                          <strong>
                            {
                              questions.filter(
                                (q) => q.origin === "vizeden uyarlama",
                              ).length
                            }
                          </strong>
                          <span>Vizeden uyarlama soru</span>
                        </div>
                      </div>
                      <section className="panel scope-panel">
                        <h2>Kapsamı nasıl belirledik?</h2>
                        {scopeNotes.map((note, i) => (
                          <div className="scope-row" key={note}>
                            <span>{String(i + 1).padStart(2, "0")}</span>
                            <p>{note}</p>
                          </div>
                        ))}
                      </section>
                      <div className="section-title">
                        <h2>Ders kaynakları</h2>
                      </div>
                      <div className="sources-grid">
                        {sources
                          .filter((s) => s.kind === "ders")
                          .map((s) => (
                            <div className="panel source-item" key={s.id}>
                              <BookOpen size={21} />
                              <h3>{s.title}</h3>
                              <p>{s.description}</p>
                            </div>
                          ))}
                      </div>
                      <div className="section-title">
                        <h2>Tamamlayıcı kaynaklar</h2>
                        <span className="muted">Erişim: 25 Ekim 2026</span>
                      </div>
                      <div className="sources-grid">
                        {sources
                          .filter((s) => s.kind === "ek")
                          .map((s) => (
                            <a
                              className="panel source-item"
                              href={s.url}
                              target="_blank"
                              rel="noreferrer"
                              key={s.id}
                            >
                              <ArrowUpRight size={19} />
                              <h3>{s.title}</h3>
                              <p>{s.description}</p>
                              <span className="source-link">
                                Kaynağı aç <ArrowUpRight size={14} />
                              </span>
                            </a>
                          ))}
                      </div>
                    </>
                  )}
                  {view === "account" && <AccountView study={study} />}
                </>
              )}
            </>
          )}
          <footer>
            <span>
              sözel<span className="brand-dot">.</span>{" "}
              <span className="footer-sep">/</span> Anlayarak öğren, güvenle
              ilerle.
            </span>
            <span>Senin notlarınla, senin hızında.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
function Stat({
  icon: Icon,
  value,
  label,
  tone,
}: {
  icon: typeof BookOpen;
  value: string | number;
  label: string;
  tone: string;
}) {
  return (
    <div className="stat-card">
      <span className={`stat-icon ${tone}`}>
        <Icon size={21} />
      </span>
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
function Empty({
  title,
  text,
  action,
  actionText,
}: {
  title: string;
  text: string;
  action?: () => void;
  actionText?: string;
}) {
  return (
    <div className="empty panel">
      <CheckCircle2 size={38} />
      <h2>{title}</h2>
      <p>{text}</p>
      {action && (
        <button className="button" onClick={action}>
          {actionText}
          <ArrowRight size={17} />
        </button>
      )}
    </div>
  );
}
function ShieldIcon() {
  return <CheckCircle2 size={17} />;
}
