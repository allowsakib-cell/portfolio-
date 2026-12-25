"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Sparkles, Square } from "lucide-react";
import { FLOATING_PANELS, SITE_INFO } from "@/data/archive";
import { ParticlePortrait } from "./ParticlePortrait";

interface HeroGalleryProps {
  onSelectPanelHref: (href: string) => void;
}

export function HeroGallery({ onSelectPanelHref }: HeroGalleryProps) {
  const heroRef = useRef<HTMLElement>(null);
  const panelsWrapRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  // Sync initial preference from OS prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduceMotion(true);
    }
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Subtle museum entrance choreography via GSAP
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-chrome", {
        opacity: 0,
        y: 12,
        duration: 0.72,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
      gsap.from(".hero-panel-card", {
        opacity: 0,
        y: 18,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.14,
        ease: "power3.out",
        clearProps: "opacity",
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  // Subtle cursor-driven 3D parallax for floating museum canvases on desktop
  useEffect(() => {
    if (reduceMotion) return;
    const hero = heroRef.current;
    const wrap = panelsWrapRef.current;
    if (!hero || !wrap) return;

    const panelNodes = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-parallax-depth]")
    );

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;

      for (const node of panelNodes) {
        const depth = Number(node.dataset.parallaxDepth || "1");
        const tilt = node.dataset.tilt || "";
        const tx = -currentX * 16 * depth;
        const ty = -currentY * 11 * depth;
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) perspective(1100px) ${tilt}`;
      }
      raf = requestAnimationFrame(tick);
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0a09]"
    >
      {/* Ambient archival ghost plates (deep depth matching hero reference) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ghost-plate left-[1%] top-[24%] h-20 w-16 opacity-35" />
        <div className="ghost-plate left-[27%] top-[49%] h-12 w-10 opacity-30" />
        <div className="ghost-plate right-[26%] top-[36%] h-10 w-9 opacity-30" />
        <div className="ghost-plate right-[4%] top-[20%] h-28 w-24 opacity-45" />
        <div className="grain-overlay absolute inset-0" />
      </div>

      {/* Desktop full-bleed interactive Three.js portrait */}
      <div className="hidden lg:block lg:absolute lg:inset-0 lg:z-0">
        <ParticlePortrait
          reduceMotion={reduceMotion}
          onWebGLUnsupported={() => setWebglUnsupported(true)}
        />
      </div>

      {/* Warm obsidian rim-lighting vignette */}
      <div aria-hidden="true" className="hero-vignette pointer-events-none absolute inset-0 z-[1]" />

      {/* 5 Asymmetrical Floating 3D Parallax Canvases (Desktop & large screens) */}
      <div
        ref={panelsWrapRef}
        className="pointer-events-none absolute inset-0 z-[2] hidden lg:block"
        style={{ perspective: "1200px" }}
      >
        {FLOATING_PANELS.map((panel) => (
          <a
            key={panel.id}
            href={panel.href}
            data-parallax-depth={panel.depth}
            data-tilt={panel.tiltStyle}
            onClick={(e) => {
              e.preventDefault();
              onSelectPanelHref(panel.href);
            }}
            style={{
              transform: `perspective(1100px) ${panel.tiltStyle}`,
            }}
            className={`hero-panel-card gallery-frame pointer-events-auto group absolute block overflow-hidden ${panel.className}`}
            aria-label={`${panel.label} — ${panel.subtitle}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161310]">
              <picture>
                <source srcSet={panel.image} type="image/webp" />
                <img
                  src={panel.fallbackImage}
                  alt={panel.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a09]/55 via-transparent to-[#0b0a09]/55" />

              {/* Crisp plate title matching reference aesthetic */}
              <div className="absolute left-3 top-2.5 flex items-center gap-2 text-[12px] tracking-[0.06em] text-[#f2e7d3] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                <span aria-hidden="true" className="inline-block h-px w-3.5 bg-[#cfa470]" />
                <span className="font-normal">{panel.label}</span>
              </div>

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#ebd2a7]">
                  {panel.subtitle}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#ebd2a7]" strokeWidth={1.6} />
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Minimal Swiss Editorial UI Overlay */}
      <header className="hero-chrome relative z-10 flex w-full items-center justify-between px-5 pt-5 sm:px-9 sm:pt-7 lg:px-12">
        <a
          href="#home"
          className="group flex items-center gap-4 text-[#f2e7d3] transition-opacity hover:opacity-85"
          aria-label="Sakib Home"
        >
          <span className="font-sans text-[15px] font-medium tracking-[0.34em] text-[#ebd2a7] sm:text-[17px]">
            {SITE_INFO.wordmark}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-px w-14 bg-[#cfa470]/60 transition-all duration-300 group-hover:w-20 sm:block"
          />
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-3">
          {[
            { label: "Canon", href: "#canon" },
            { label: "Videos", href: "#videos" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onSelectPanelHref(item.href);
              }}
              className="rounded-[2px] border border-[#f2e7d3]/22 bg-[#0b0a09]/55 px-3 py-1.5 text-[12px] tracking-[0.06em] text-[#e6d9c2] backdrop-blur-sm transition-colors hover:border-[#cfa470]/80 hover:bg-[#cfa470]/12 hover:text-[#fff6e5] sm:px-5 sm:py-2 sm:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      {/* Mobile/Tablet dedicated unobstructed portrait stage (zero card overlap!) */}
      <div className="relative z-[2] mt-2 h-[50svh] min-h-[300px] max-h-[460px] w-full shrink-0 lg:hidden">
        <ParticlePortrait
          reduceMotion={reduceMotion}
          onWebGLUnsupported={() => setWebglUnsupported(true)}
        />
      </div>

      {/* Desktop spacer keeping portrait center unobstructed */}
      <div className="hidden lg:block lg:flex-1" />

      {/* Bottom Editorial Typography Overlay */}
      <div className="hero-chrome relative z-10 flex w-full flex-col justify-between gap-5 px-5 pb-7 pt-3 sm:flex-row sm:items-end sm:px-9 sm:pb-9 lg:px-12 lg:pb-11">
        <div className="max-w-xl">
          <h1 className="font-display text-[3.1rem] leading-[0.95] font-light tracking-[-0.02em] text-[#ebd2a7] sm:text-[4.25rem]">
            {SITE_INFO.name}
          </h1>
          <div className="archival-rule my-3 w-28 sm:my-3.5 sm:w-40" />
          <p className="text-[14.5px] leading-[1.6] text-[#e6d9c2] sm:text-[15.5px]">
            {SITE_INFO.subtitle}
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
            <a
              href={SITE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[#cfa470] transition-colors hover:text-[#f2e7d3]"
            >
              <span>YouTube — {SITE_INFO.youtubeLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
            </a>
            <span className="font-mono-meta hidden text-[10.5px] uppercase tracking-[0.16em] text-[#9a8a73] sm:inline">
              {reduceMotion || webglUnsupported
                ? "Static archival portrait"
                : "Move cursor across portrait"}
            </span>
          </div>
        </div>

        {/* Bottom-right: Accessible Reduce Motion toggle + Scroll cue */}
        <div className="flex items-center gap-3 self-start sm:self-end">
          {!webglUnsupported && (
            <button
              type="button"
              onClick={() => setReduceMotion((prev) => !prev)}
              className="font-mono-meta inline-flex items-center gap-2 rounded-[2px] border border-[#f2e7d3]/18 bg-[#0b0a09]/65 px-3 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-[#c9baa3] backdrop-blur-sm transition-colors hover:border-[#cfa470]/65 hover:text-[#f2e7d3]"
            >
              {reduceMotion ? (
                <>
                  <Sparkles className="h-3 w-3 text-[#cfa470]" strokeWidth={1.6} />
                  <span>Enable particles</span>
                </>
              ) : (
                <>
                  <Square className="h-2.5 w-2.5 text-[#cfa470]" strokeWidth={1.8} />
                  <span>Reduce motion</span>
                </>
              )}
            </button>
          )}

          <a
            href="#canon"
            onClick={(e) => {
              e.preventDefault();
              onSelectPanelHref("#canon");
            }}
            className="font-mono-meta inline-flex items-center gap-1.5 px-2 py-1.5 text-[10.5px] uppercase tracking-[0.18em] text-[#c9baa3] transition-colors hover:text-[#ebd2a7]"
          >
            <span>Enter Canon</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#cfa470]" strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  );
}
