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

const uiCopy = {
  searchLabel: { en: "Search library", sw: "Tafuta maktaba" },
  searchPlaceholder: {
    en: "Search books, chapters, strategy, finance, leadership...",
    sw: "Tafuta vitabu, sura, mkakati, fedha, uongozi..."
  },
  noResults: {
    en: "No matching books found. Try another keyword.",
    sw: "Hakuna kitabu kilichopatikana. Jaribu neno lingine."
  },
  explore: { en: "Library explorer", sw: "Mchunguzi wa maktaba" },
  featured: { en: "Featured books", sw: "Vitabu muhimu" },
  activeBook: { en: "Active book", sw: "Kitabu kinachoendelea" },
  jumpTo: { en: "Jump to chapter", sw: "Ruka kwenda sura" },
  searchResults: { en: "Matching books", sw: "Vitabu vinavyolingana" },
  bookmark: { en: "Save", sw: "Hifadhi" },
  saved: { en: "Saved", sw: "Imehifadhiwa" },
  openBook: { en: "Open book", sw: "Fungua kitabu" },
  overview: { en: "Overview", sw: "Muhtasari" }
} as const;

function copyFor(language: Language, item: { en: string; sw: string }) {
  return item[language];
}

function Logo({ className = "brand-logo" }: { className?: string }) {
  return <img src="/marino-logo.svg" alt="Marino Transport Ltd" className={className} />;
}

function WatermarkField() {
  return (
    <div className="watermark-field" aria-hidden>
      {Array.from({ length: 8 }).map((_, index) => (
        <img
          key={index}
          src="/marino-logo.svg"
          alt=""
          className={`watermark watermark-${(index % 6) + 1}`}
          draggable={false}
        />
      ))}
    </div>
  );
}

function BookCover({
  section,
  language,
  active,
  onSelect
}: {
  section: BookSection;
  language: Language;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button className={`book-cover ${active ? "active" : ""}`} onClick={onSelect}>
      <span className="book-cover-kicker">{copyFor(language, section.eyebrow)}</span>
      <strong>{copyFor(language, section.label)}</strong>
      <p>{copyFor(language, section.title)}</p>
      <span className="book-cover-link">{copyFor(language, uiCopy.openBook)}</span>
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
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>(() => {
    const raw = window.localStorage.getItem(storageKeys.notes);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const raw = window.localStorage.getItem(storageKeys.bookmarks);
    return raw ? (JSON.parse(raw) as string[]) : [];
  });

  const filteredSections = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return sections;

    return sections.filter((section) => {
      const searchSpace = [
        section.id,
        section.label.en,
        section.label.sw,
        section.title.en,
        section.title.sw,
        section.intro.en,
        section.intro.sw,
        section.purpose.en,
        section.purpose.sw,
        ...section.chapters.flatMap((chapter) => [
          chapter.title.en,
          chapter.title.sw,
          chapter.summary.en,
          chapter.summary.sw,
          ...chapter.paragraphs.map((paragraph) => paragraph.en),
          ...chapter.paragraphs.map((paragraph) => paragraph.sw)
        ])
      ]
        .join(" ")
        .toLowerCase();

      return searchSpace.includes(search);
    });
  }, [query]);

  useEffect(() => {
    if (!filteredSections.some((section) => section.id === activeSectionId)) {
      setActiveSectionId(filteredSections[0]?.id ?? sections[0].id);
    }
  }, [activeSectionId, filteredSections]);

  const section = useMemo(
    () => filteredSections.find((entry) => entry.id === activeSectionId) ??
      sections.find((entry) => entry.id === activeSectionId) ??
      filteredSections[0] ??
      sections[0],
    [activeSectionId, filteredSections]
  );

  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    window.localStorage.setItem(storageKeys.language, language);
  }, [language]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.section, section.id);
    document.documentElement.lang = language;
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

        <div className="search-panel">
          <label className="search-label" htmlFor="library-search">
            {copyFor(language, uiCopy.searchLabel)}
          </label>
          <input
            id="library-search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copyFor(language, uiCopy.searchPlaceholder)}
          />
        </div>

        <div className="sidebar-list">
          {filteredSections.length > 0 ? (
            filteredSections.map((entry) => (
              <div key={entry.id} className={`sidebar-row ${entry.id === section.id ? "active" : ""}`}>
                <button className="sidebar-book-button" onClick={() => setActiveSectionId(entry.id)}>
                  <span className="section-eyebrow">{copyFor(language, entry.eyebrow)}</span>
                  <strong>{copyFor(language, entry.label)}</strong>
                </button>
                <button
                  className={`bookmark-pill ${bookmarks.includes(entry.id) ? "is-bookmarked" : ""}`}
                  onClick={() => toggleBookmark(entry.id)}
                >
                  {bookmarks.includes(entry.id)
                    ? copyFor(language, uiCopy.saved)
                    : copyFor(language, uiCopy.bookmark)}
                </button>
              </div>
            ))
          ) : (
            <div className="empty-search">{copyFor(language, uiCopy.noResults)}</div>
          )}
        </div>
      </aside>

      <main className="content-area">
        <header className="topbar glass-panel">
          <div className="topbar-copy">
            <p className="topbar-kicker">{copyFor(language, uiCopy.explore)}</p>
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
            <button
              className={`admin-toggle ${adminMode ? "active" : ""}`}
              onClick={() => setAdminMode((state) => !state)}
            >
              {copyFor(language, interfaceCopy.admin)}
            </button>
            <button className="export-button" onClick={() => window.print()}>
              {copyFor(language, interfaceCopy.export)}
            </button>
          </div>
        </header>

        <section className="hero-shell glass-panel">
          <div className="hero-copy">
            <span className="eyebrow">{copyFor(language, section.eyebrow)}</span>
            <h3>{copyFor(language, section.title)}</h3>
            <p className="lead">{copyFor(language, section.intro)}</p>
          </div>
          <div className="hero-side">
            <div className="hero-brand-panel">
              <Logo className="hero-logo" />
              <p>{copyFor(language, section.purpose)}</p>
            </div>
            <div className="hero-metrics">
              {section.metrics.map((metric) => (
                <article key={metric.label.en} className="metric-card">
                  <span>{copyFor(language, metric.label)}</span>
                  <strong>{copyFor(language, metric.value)}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="library-grid-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{copyFor(language, uiCopy.searchResults)}</p>
              <h4>{copyFor(language, uiCopy.featured)}</h4>
            </div>
            <span className="results-chip">{filteredSections.length}</span>
          </div>

          <div className="book-grid">
            {filteredSections.map((entry) => (
              <BookCover
                key={entry.id}
                section={entry}
                language={language}
                active={entry.id === section.id}
                onSelect={() => setActiveSectionId(entry.id)}
              />
            ))}
          </div>
        </section>

        <section className="book-layout">
          <div className="book-column">
            <section className="chapter-nav glass-panel">
              <div className="chapter-nav-header">
                <div>
                  <span className="eyebrow">{copyFor(language, uiCopy.activeBook)}</span>
                  <h4>{copyFor(language, section.label)}</h4>
                </div>
                <p>{copyFor(language, uiCopy.jumpTo)}</p>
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
                  <span className="chapter-index">{copyFor(language, uiCopy.overview)}</span>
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

                  {chapter.quote && (
                    <blockquote className="chapter-quote">{copyFor(language, chapter.quote)}</blockquote>
                  )}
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

            <section className="insight-panel glass-panel brand-panel">
              <Logo className="brand-panel-logo" />
              <p className="closing-note">{copyFor(language, interfaceCopy.vision)}</p>
            </section>
          </aside>
        </section>
      </main>
    </div>
  );
}
