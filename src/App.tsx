import { useEffect, useMemo, useRef, useState } from "react";
import { interfaceCopy, sections, type BookSection, type Language } from "./data/content";

const langOptions: Array<{ value: Language; label: string }> = [
  { value: "en", label: "English" },
  { value: "sw", label: "Swahili" }
];

const storageKeys = {
  language: "marino-book-language",
  section: "marino-book-section",
  notes: "marino-book-notes",
  bookmarks: "marino-book-bookmarks"
} as const;

function copyFor(language: Language, item: { en: string; sw: string }) {
  return item[language];
}

function Logo() {
  return <img src="/marino-logo.svg" alt="Marino Transport Ltd" className="brand-logo" />;
}

function WatermarkField() {
  return (
    <div className="watermark-field" aria-hidden>
      {Array.from({ length: 6 }).map((_, index) => (
        <img
          key={index}
          src="/marino-logo.svg"
          alt=""
          className={`watermark watermark-${index + 1}`}
          draggable={false}
        />
      ))}
    </div>
  );
}

function SectionCard({
  section,
  language,
  active,
  bookmarked,
  onSelect,
  onToggleBookmark
}: {
  section: BookSection;
  language: Language;
  active: boolean;
  bookmarked: boolean;
  onSelect: () => void;
  onToggleBookmark: () => void;
}) {
  return (
    <button className={`section-card ${active ? "active" : ""}`} onClick={onSelect}>
      <span className="section-eyebrow">{copyFor(language, section.eyebrow)}</span>
      <strong>{copyFor(language, section.label)}</strong>
      <p>{copyFor(language, section.purpose)}</p>
      <span
        className={`bookmark-pill ${bookmarked ? "is-bookmarked" : ""}`}
        onClick={(event) => {
          event.stopPropagation();
          onToggleBookmark();
        }}
      >
        {bookmarked ? "Saved" : "Save"}
      </span>
    </button>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = window.localStorage.getItem(storageKeys.language);
    return saved === "sw" ? "sw" : "en";
  });
  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    return window.localStorage.getItem(storageKeys.section) ?? sections[0].id;
  });
  const [adminMode, setAdminMode] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    const raw = window.localStorage.getItem(storageKeys.notes);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const raw = window.localStorage.getItem(storageKeys.bookmarks);
    return raw ? (JSON.parse(raw) as string[]) : [];
  });

  const section = useMemo(
    () => sections.find((entry) => entry.id === activeSectionId) ?? sections[0],
    [activeSectionId]
  );
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    window.localStorage.setItem(storageKeys.language, language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.section, section.id);
    document.documentElement.lang = language === "sw" ? "sw" : "en";
  }, [language, section.id]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.notes, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.bookmarks, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]
    );
  };

  const currentNote = notes[section.id] ?? "";
  const topMetrics = [
    { label: { en: "Books", sw: "Vitabu" }, value: String(sections.length) },
    {
      label: { en: "Chapters", sw: "Sura" },
      value: String(sections.reduce((sum, item) => sum + item.chapters.length, 0))
    },
    { label: { en: "Bookmarks", sw: "Alama" }, value: String(bookmarks.length) }
  ];

  return (
    <div className="app-shell">
      <WatermarkField />
      <aside className="sidebar glass-panel">
        <div className="sidebar-brand">
          <Logo />
          <div>
            <p className="sidebar-kicker">{copyFor(language, interfaceCopy.libraryTitle)}</p>
            <h1>Marino Transport Ltd</h1>
            <p className="sidebar-tagline">{copyFor(language, interfaceCopy.tagline)}</p>
          </div>
        </div>

        <div className="sidebar-stats">
          {topMetrics.map((metric) => (
            <div key={metric.value + metric.label.en} className="mini-stat">
              <span>{copyFor(language, metric.label)}</span>
              <strong>{metric.value}</strong>
            </div>
          ))}
        </div>

        <div className="sidebar-list">
          {sections.map((entry) => (
            <SectionCard
              key={entry.id}
              section={entry}
              language={language}
              active={entry.id === section.id}
              bookmarked={bookmarks.includes(entry.id)}
              onSelect={() => setActiveSectionId(entry.id)}
              onToggleBookmark={() => toggleBookmark(entry.id)}
            />
          ))}
        </div>
      </aside>

      <main className="content-area">
        <header className="topbar glass-panel">
          <div>
            <p className="topbar-kicker">{copyFor(language, section.eyebrow)}</p>
            <h2>{copyFor(language, interfaceCopy.appTitle)}</h2>
            <p className="topbar-intro">{copyFor(language, interfaceCopy.vision)}</p>
          </div>

          <div className="topbar-actions">
            <div className="language-switcher" role="tablist" aria-label={copyFor(language, interfaceCopy.language)}>
              {langOptions.map((option) => (
                <button
                  key={option.value}
                  className={option.value === language ? "active" : ""}
                  onClick={() => setLanguage(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button className={`admin-toggle ${adminMode ? "active" : ""}`} onClick={() => setAdminMode((state) => !state)}>
              {copyFor(language, interfaceCopy.admin)}
            </button>
            <button className="export-button" onClick={() => window.print()}>
              {copyFor(language, interfaceCopy.export)}
            </button>
          </div>
        </header>

        <section className="hero-panel glass-panel">
          <div className="hero-copy">
            <span className="eyebrow">{copyFor(language, section.label)}</span>
            <h3>{copyFor(language, section.title)}</h3>
            <p className="lead">{copyFor(language, section.intro)}</p>
          </div>
          <div className="hero-metrics">
            {section.metrics.map((metric) => (
              <article key={metric.label.en} className="metric-card">
                <span>{copyFor(language, metric.label)}</span>
                <strong>{copyFor(language, metric.value)}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="book-layout">
          <div className="book-column">
            <section className="chapter-nav glass-panel">
              <div className="chapter-nav-header">
                <div>
                  <span className="eyebrow">{copyFor(language, interfaceCopy.chapters)}</span>
                  <h4>{copyFor(language, section.purpose)}</h4>
                </div>
                <p>{copyFor(language, interfaceCopy.saved)}</p>
              </div>
              <div className="chapter-pills">
                {section.chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    onClick={() =>
                      chapterRefs.current[chapter.id]?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      })
                    }
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {copyFor(language, chapter.title)}
                  </button>
                ))}
              </div>
            </section>

            <section className="reading-surface glass-panel">
              {section.chapters.map((chapter) => (
                <article
                  key={chapter.id}
                  className="chapter-block"
                  ref={(node) => {
                    chapterRefs.current[chapter.id] = node;
                  }}
                >
                  <span className="chapter-index">{copyFor(language, section.label)}</span>
                  <h5>{copyFor(language, chapter.title)}</h5>
                  <p className="chapter-summary">{copyFor(language, chapter.summary)}</p>
                  {chapter.paragraphs.map((paragraph, index) => (
                    <p key={chapter.id + index} className="chapter-paragraph">
                      {copyFor(language, paragraph)}
                    </p>
                  ))}
                  {chapter.bullets && (
                    <ul className="chapter-bullets">
                      {chapter.bullets.map((bullet, index) => (
                        <li key={chapter.id + "bullet" + index}>{copyFor(language, bullet)}</li>
                      ))}
                    </ul>
                  )}
                  {chapter.quote && <blockquote className="chapter-quote">{copyFor(language, chapter.quote)}</blockquote>}
                </article>
              ))}
            </section>
          </div>

          <aside className="insight-column">
            <section className="insight-panel glass-panel">
              <span className="eyebrow">{copyFor(language, interfaceCopy.keySignals)}</span>
              <div className="signal-stack">
                {section.metrics.map((metric) => (
                  <div key={metric.label.en + "signal"} className="signal-card">
                    <span>{copyFor(language, metric.label)}</span>
                    <strong>{copyFor(language, metric.value)}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="insight-panel glass-panel">
              <span className="eyebrow">{copyFor(language, interfaceCopy.notes)}</span>
              <textarea
                value={currentNote}
                onChange={(event) =>
                  setNotes((current) => ({ ...current, [section.id]: event.target.value }))
                }
                placeholder={copyFor(language, interfaceCopy.notesPlaceholder)}
                disabled={!adminMode}
              />
              <p className="note-status">
                {adminMode
                  ? copyFor(language, interfaceCopy.saved)
                  : `${copyFor(language, interfaceCopy.admin)} OFF`}
              </p>
            </section>

            <section className="insight-panel glass-panel">
              <span className="eyebrow">Marino</span>
              <p className="closing-note">{copyFor(language, interfaceCopy.vision)}</p>
              <Logo />
            </section>
          </aside>
        </section>
      </main>
    </div>
  );
}
