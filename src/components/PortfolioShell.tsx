"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Film,
  Layers,
  Mail,
} from "lucide-react";
import {
  CANON_ENTRIES,
  EPISTEMIC_LABELS,
  ESSAYS_ENTRIES,
  FLOATING_PANELS,
  POETRY_ENTRIES,
  PROJECT_ENTRIES,
  SITE_INFO,
  SKILLS_LIST,
  VIDEO_ENTRIES,
  type ArchiveEntry,
} from "@/data/archive";
import { ArchiveDrawer } from "./ArchiveDrawer";
import { HeroGallery } from "./HeroGallery";

function SectionHeader({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="font-mono-meta mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#cfa470]">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-[#cfa470]/45" />
      </div>
      <h2 className="font-display text-[2.45rem] leading-[1.05] font-light tracking-[-0.015em] text-[#f2e7d3] sm:text-[3.3rem]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.68] text-[#c9baa3] sm:text-[16.5px]">
        {intro}
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isExpanding =
    status.toLowerCase().includes("expansion") ||
    status.toLowerCase().includes("production") ||
    status.toLowerCase().includes("placeholder");

  return (
    <span
      className={`font-mono-meta inline-flex items-center border px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
        isExpanding
          ? "border-[#cfa470]/45 bg-[#cfa470]/10 text-[#ebd2a7]"
          : "border-[#f2e7d3]/18 bg-[#f2e7d3]/[0.04] text-[#c9baa3]"
      }`}
    >
      {status}
    </span>
  );
}

function EntryRow({
  entry,
  onOpen,
  onNavigate,
  showIndex = false,
}: {
  entry: ArchiveEntry;
  onOpen?: (entry: ArchiveEntry) => void;
  onNavigate?: (href: string) => void;
  showIndex?: boolean;
}) {
  const handleAction = () => {
    if (onOpen && (entry.details || entry.isPlaceholderLink || entry.id === "sakib-video-studio")) {
      onOpen(entry);
      return;
    }
    if (entry.href.startsWith("#") && onNavigate) {
      onNavigate(entry.href);
    } else if (entry.href.startsWith("http")) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
    } else if (onOpen) {
      onOpen(entry);
    }
  };

  return (
    <article className="group border-t border-[var(--hairline)] py-7 transition-colors hover:border-[#cfa470]/45 sm:py-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6">
        {/* Left index / metadata column */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:col-span-3 md:flex-col md:items-start md:gap-1.5">
          {showIndex && entry.index && (
            <span className="font-mono-meta text-[12px] tracking-[0.18em] text-[#cfa470]">
              {entry.index}
            </span>
          )}
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.15em] text-[#9a8a73]">
            {entry.type}
          </span>
          <StatusBadge status={entry.status} />
        </div>

        {/* Center title + 2-3 sentence summary */}
        <div className="md:col-span-7">
          <h3 className="font-display text-[1.55rem] leading-[1.18] font-normal text-[#f2e7d3] transition-colors group-hover:text-[#ebd2a7] sm:text-[1.8rem]">
            {onOpen ? (
              <button
                type="button"
                onClick={handleAction}
                className="text-left focus-visible:outline-offset-4"
              >
                {entry.title}
              </button>
            ) : (
              entry.title
            )}
          </h3>
          <p className="mt-2.5 max-w-[62ch] text-[15px] leading-[1.72] text-[#c9baa3]">
            {entry.summary}
          </p>
        </div>

        {/* Right action link */}
        <div className="flex items-start md:col-span-2 md:justify-end">
          {entry.href.startsWith("http") && !onOpen ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-meta inline-flex items-center gap-1.5 border-b border-[#cfa470]/45 pb-1 text-[11px] uppercase tracking-[0.14em] text-[#ebd2a7] transition-colors hover:border-[#f2e7d3] hover:text-[#f2e7d3]"
            >
              <span>{entry.actionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          ) : (
            <button
              type="button"
              onClick={handleAction}
              className="font-mono-meta inline-flex items-center gap-1.5 border-b border-[#cfa470]/45 pb-1 text-[11px] uppercase tracking-[0.14em] text-[#ebd2a7] transition-colors hover:border-[#f2e7d3] hover:text-[#f2e7d3]"
            >
              <span>{entry.actionLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function PortfolioShell() {
  const [activeEntry, setActiveEntry] = useState<ArchiveEntry | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const navigateTo = useCallback((href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", href);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable in non-secure/restricted contexts
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] text-[#f2e7d3]">
      {/* Subtle archival sticky bar appearing after scrolling past the hero */}
      <div
        aria-hidden={!showStickyBar}
        className={`fixed inset-x-0 top-0 z-30 border-b border-[var(--hairline)] bg-[#0b0a09]/92 backdrop-blur-md transition-all duration-300 ${
          showStickyBar
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-9">
          <a
            href="#home"
            tabIndex={showStickyBar ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              navigateTo("#home");
            }}
            className="text-[12px] font-medium tracking-[0.28em] text-[#ebd2a7]"
          >
            {SITE_INFO.wordmark}
          </a>

          <nav
            aria-label="Section navigation"
            className="flex items-center gap-3 overflow-x-auto text-[11px] uppercase tracking-[0.14em] text-[#c9baa3] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5"
          >
            {[
              { label: "Canon", href: "#canon" },
              { label: "Essays", href: "#essays" },
              { label: "Poetry", href: "#poetry" },
              { label: "Videos", href: "#videos" },
              { label: "Projects", href: "#projects" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={showStickyBar ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
                className="font-mono-meta whitespace-nowrap transition-colors hover:text-[#ebd2a7]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* SECTION 1 — Immersive 3D Hero Gallery */}
      <HeroGallery onSelectPanelHref={navigateTo} />

      {/* Quiet Editorial Intro Bio Band (connects hero to The Canon cleanly within one scroll) */}
      <div className="border-y border-[var(--hairline)] bg-[#0f0d0a]">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-9 sm:py-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline">
            <div className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#cfa470] md:col-span-3">
              Archive Note
            </div>
            <p className="max-w-[68ch] text-[15px] leading-[1.78] text-[#e6d9c2] sm:text-[16px] md:col-span-9">
              {SITE_INFO.shortBio}
            </p>
          </div>

          {/* Mobile/Tablet 5-panel gallery strip (zero overlap with hero portrait) */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5 lg:hidden">
            {FLOATING_PANELS.map((panel, i) => (
              <a
                key={panel.id}
                href={panel.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(panel.href);
                }}
                className={`gallery-frame group block overflow-hidden ${
                  i === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#161310] ${
                    i === 4 ? "aspect-[16/7] sm:aspect-[4/3]" : "aspect-[4/3]"
                  }`}
                >
                  <picture>
                    <source srcSet={panel.image} type="image/webp" />
                    <img
                      src={panel.fallbackImage}
                      alt={panel.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09]/80 via-[#0b0a09]/15 to-[#0b0a09]/40" />
                  <span className="absolute bottom-2 left-2.5 flex items-center gap-1.5 text-[11px] tracking-[0.06em] text-[#f2e7d3]">
                    <span aria-hidden="true" className="inline-block h-px w-2.5 bg-[#cfa470]" />
                    {panel.label}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-5 sm:px-9">
        {/* SECTION 2 — #canon */}
        <section
          id="canon"
          className="scroll-mt-20 border-b border-[var(--hairline)] py-20 sm:py-28"
        >
          <SectionHeader
            index="01 / The Canon"
            title="The Canon"
            intro="Nine foundational documents ordered from baseline reality to active expansion. Select any entry to open its reading dossier and PDF placeholder."
          />

          <div className="border-b border-[var(--hairline)]">
            {CANON_ENTRIES.map((entry) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                showIndex
                onOpen={setActiveEntry}
              />
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#9a8a73]">
            <span className="font-mono-meta inline-flex items-center gap-2 uppercase tracking-[0.14em]">
              <FileText className="h-3.5 w-3.5 text-[#cfa470]" strokeWidth={1.6} />
              9 indexed entries · 7 Final · 2 In expansion
            </span>
            <span>Click any row to open the distraction-free reading drawer.</span>
          </div>
        </section>

        {/* SECTION 3 — #essays */}
        <section
          id="essays"
          className="scroll-mt-20 border-b border-[var(--hairline)] py-20 sm:py-28"
        >
          <SectionHeader
            index="02 / Literature"
            title="Essays & Scripts"
            intro="Applied writing — frameworks taken into specific problems."
          />

          <div className="border-b border-[var(--hairline)]">
            {ESSAYS_ENTRIES.map((entry) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                onOpen={entry.isPlaceholderLink ? setActiveEntry : undefined}
                onNavigate={navigateTo}
              />
            ))}
          </div>
        </section>

        {/* SECTION 4 — #poetry */}
        <section
          id="poetry"
          className="scroll-mt-20 border-b border-[var(--hairline)] py-20 sm:py-28"
        >
          <SectionHeader
            index="03 / Poetry"
            title="Poetry"
            intro="Poems, and the idea each one is built around."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {POETRY_ENTRIES.map((poem) => (
              <article
                key={poem.id}
                className="flex flex-col border-t border-[#cfa470]/40 pt-6"
              >
                <div className="font-mono-meta mb-2.5 flex items-center justify-between gap-2 text-[10.5px] uppercase tracking-[0.18em] text-[#9a8a73]">
                  <span className="text-[#cfa470]">Plate {poem.index}</span>
                  <span>{poem.type} · {poem.status}</span>
                </div>

                <h3 className="font-display text-[1.9rem] leading-[1.15] font-normal text-[#f2e7d3]">
                  {poem.title}
                </h3>

                {/* 2-3 line summary directly under title as specified */}
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#c9baa3]">
                  {poem.summary}
                </p>

                <div className="archival-rule my-5 w-16" />

                <div className="font-display flex-1 space-y-4 text-[1.22rem] leading-[1.58] italic text-[#f2e7d3]/92">
                  {poem.stanzas.map((stanza, si) => (
                    <p key={si} className="whitespace-pre-line">
                      {stanza.join("\n")}
                    </p>
                  ))}
                </div>

                <p className="font-mono-meta mt-6 border-t border-[var(--hairline)] pt-3 text-[10px] leading-[1.5] tracking-[0.06em] text-[#8e7e68]">
                  {poem.note}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 5 — #videos */}
        <section
          id="videos"
          className="scroll-mt-20 border-b border-[var(--hairline)] py-20 sm:py-28"
        >
          <SectionHeader
            index="04 / Documentary & Film"
            title="Videos & Documentary"
            intro="Video essays and documentary work."
          />

          {/* Featured channel link bar */}
          <div className="mb-10 flex flex-col justify-between gap-5 border border-[var(--hairline-amber)] bg-[#14110d] p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#cfa470]/45 text-[#cfa470]">
                <Film className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <div className="font-mono-meta text-[10.5px] uppercase tracking-[0.18em] text-[#cfa470]">
                  YouTube Channel · Primary Archive
                </div>
                <h3 className="font-display mt-1 text-[1.75rem] leading-tight text-[#f2e7d3]">
                  {SITE_INFO.youtubeLabel}
                </h3>
                <p className="mt-1 text-[14px] text-[#c9baa3]">
                  Spoken video essays translating oral-first frameworks into paced visual narrative.
                </p>
              </div>
            </div>

            <a
              href={SITE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#cfa470]/70 bg-[#cfa470]/12 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#f2e7d3] transition-colors hover:border-[#ebd2a7] hover:bg-[#cfa470]/22"
            >
              <span>Visit Channel</span>
              <ArrowUpRight className="h-4 w-4 text-[#ebd2a7]" strokeWidth={1.6} />
            </a>
          </div>

          <div className="border-b border-[var(--hairline)]">
            {VIDEO_ENTRIES.map((entry) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                onOpen={setActiveEntry}
              />
            ))}
          </div>
        </section>

        {/* SECTION 6 — #projects */}
        <section
          id="projects"
          className="scroll-mt-20 border-b border-[var(--hairline)] py-20 sm:py-28"
        >
          <SectionHeader
            index="05 / Technology"
            title="Projects & Tools"
            intro="Things built to make the work possible."
          />

          {PROJECT_ENTRIES.map((project) => (
            <div
              key={project.id}
              className="border border-[var(--hairline-amber)] bg-[#13100c] p-6 sm:p-9 lg:p-11"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <div className="font-mono-meta mb-3 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#9a8a73]">
                    <Layers className="h-3.5 w-3.5 text-[#cfa470]" strokeWidth={1.6} />
                    <span>{project.type}</span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="font-display text-[2.15rem] leading-[1.1] font-normal text-[#f2e7d3] sm:text-[2.7rem]">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-[58ch] text-[15.5px] leading-[1.78] text-[#d6c8b0]">
                    {project.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-[#c9baa3]">
                    {["No account", "No upload", "Phone & desktop", "Local-first"].map(
                      (pill) => (
                        <span
                          key={pill}
                          className="font-mono-meta border border-[var(--hairline)] bg-[#0b0a09]/60 px-2.5 py-1 text-[10.5px] uppercase tracking-[0.12em]"
                        >
                          {pill}
                        </span>
                      )
                    )}
                  </div>
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => setActiveEntry(project)}
                      className="inline-flex items-center gap-2 border border-[#cfa470]/65 bg-[#cfa470]/12 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#f2e7d3] transition-colors hover:border-[#ebd2a7] hover:bg-[#cfa470]/22"
                    >
                      <span>{project.actionLabel}</span>
                      <ArrowRight className="h-4 w-4 text-[#ebd2a7]" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>

                <div className="border-t border-[var(--hairline)] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <h4 className="font-mono-meta mb-5 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                    Workflow Pipeline
                  </h4>
                  <ul className="space-y-4">
                    {[
                      {
                        step: "01",
                        name: "Editing",
                        desc: "Trim, arrange, and pace spoken essays directly in the browser.",
                      },
                      {
                        step: "02",
                        name: "Audio",
                        desc: "Balance oral-first narration cleanly on mobile or desktop.",
                      },
                      {
                        step: "03",
                        name: "Captions",
                        desc: "Draft crisp, high-contrast subtitles for small screens.",
                      },
                      {
                        step: "04",
                        name: "Export",
                        desc: "Local rendering straight from device memory—zero server upload.",
                      },
                    ].map((row) => (
                      <li
                        key={row.step}
                        className="flex gap-4 border-b border-[var(--hairline)] pb-4 last:border-b-0 last:pb-0"
                      >
                        <span className="font-mono-meta pt-0.5 text-[11px] text-[#cfa470]">
                          {row.step}
                        </span>
                        <div>
                          <div className="text-[14.5px] font-medium text-[#f2e7d3]">
                            {row.name}
                          </div>
                          <p className="mt-0.5 text-[13.5px] leading-[1.6] text-[#c9baa3]">
                            {row.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* SECTION 7 — #contact */}
        <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
          <SectionHeader
            index="06 / About, Method & Contact"
            title="About & Method"
            intro={SITE_INFO.openness}
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Longer bio + Method + Epistemic labels */}
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h3 className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                  Biography
                </h3>
                <p className="max-w-[65ch] text-[15.5px] leading-[1.82] text-[#e6d9c2]">
                  {SITE_INFO.longBio}
                </p>
              </div>

              <div className="border border-[var(--hairline)] bg-[#110f0c] p-6 sm:p-7">
                <h3 className="font-mono-meta mb-3 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                  Honest AI & Oral-First Method
                </h3>
                <p className="text-[14.5px] leading-[1.78] text-[#c9baa3]">
                  Ideas here are developed <strong className="font-medium text-[#f2e7d3]">oral-first</strong>:
                  Sakib speaks the raw thought aloud, clears the boundaries and counter-arguments,
                  and compiles the structure into archival text. AI tools are used transparently
                  as editorial instruments—for structuring transcripts, testing edge cases,
                  formatting, and building local-first software—never to outsource conviction,
                  lived observation, or epistemic responsibility.
                </p>
              </div>

              <div>
                <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                  Epistemic Labels
                </h3>
                <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                  {EPISTEMIC_LABELS.map((item) => (
                    <div
                      key={item.tag}
                      className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#ebd2a7] sm:col-span-4">
                        {item.tag}
                      </dt>
                      <dd className="text-[14px] leading-[1.6] text-[#c9baa3] sm:col-span-8">
                        {item.meaning}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right column: Skills + Contact */}
            <div className="space-y-10 lg:col-span-5">
              <div>
                <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                  Skills & Languages
                </h3>
                <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                  {SKILLS_LIST.map((skill) => (
                    <div key={skill.group} className="py-3.5">
                      <dt className="text-[14px] font-medium text-[#f2e7d3]">
                        {skill.group}
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-[1.6] text-[#c9baa3]">
                        {skill.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[var(--hairline-amber)] bg-[#14110d] p-6">
                <h3 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.2em] text-[#cfa470]">
                  Correspondence
                </h3>
                <p className="text-[14.5px] leading-[1.68] text-[#c9baa3]">
                  {SITE_INFO.openness} Reach out with clear context regarding essays,
                  documentary screening, critique, or publication inquiries.
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--hairline)] bg-[#0b0a09]/70 px-3.5 py-2.5">
                    <a
                      href={`mailto:${SITE_INFO.contactEmail}`}
                      className="inline-flex min-w-0 items-center gap-2 text-[13.5px] text-[#f2e7d3] hover:text-[#ebd2a7]"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#cfa470]" strokeWidth={1.6} />
                      <span className="truncate">{SITE_INFO.contactEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy contact email address"
                      className="font-mono-meta inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.14em] text-[#c9baa3] hover:text-[#ebd2a7]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[#cfa470]" strokeWidth={2} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" strokeWidth={1.6} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono-meta text-[10px] tracking-[0.06em] text-[#8e7e68]">
                    Placeholder email — replace in src/data/archive.ts before launch.
                  </p>

                  <a
                    href={SITE_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-between border border-[var(--hairline)] px-3.5 py-2.5 text-[13.5px] text-[#e6d9c2] transition-colors hover:border-[#cfa470]/65 hover:text-[#f2e7d3]"
                  >
                    <span>YouTube — {SITE_INFO.youtubeLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#cfa470]" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Archival Footer */}
      <footer className="border-t border-[var(--hairline)] bg-[#080706]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-9 text-[12.5px] text-[#9a8a73] sm:flex-row sm:items-center sm:px-9">
          <div className="space-y-1">
            <p className="text-[#c9baa3]">{SITE_INFO.copyright}</p>
            <p>{SITE_INFO.openness}</p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo("#home")}
            className="font-mono-meta inline-flex items-center gap-1.5 border border-[var(--hairline)] px-3 py-1.5 text-[10.5px] uppercase tracking-[0.16em] text-[#c9baa3] transition-colors hover:border-[#cfa470]/60 hover:text-[#f2e7d3]"
          >
            <span>Return to Gallery</span>
            <ArrowUp className="h-3 w-3 text-[#cfa470]" strokeWidth={1.6} />
          </button>
        </div>
      </footer>

      {/* Distraction-free Reading Drawer (native <dialog>) */}
      <ArchiveDrawer
        entry={activeEntry}
        onClose={() => setActiveEntry(null)}
      />
    </div>
  );
}
