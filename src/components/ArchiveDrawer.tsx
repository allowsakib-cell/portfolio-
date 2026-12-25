"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, FileText, X } from "lucide-react";
import type { ArchiveEntry } from "@/data/archive";

interface ArchiveDrawerProps {
  entry: ArchiveEntry | null;
  onClose: () => void;
}

export function ArchiveDrawer({ entry, onClose }: ArchiveDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entry) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [entry]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers lacking native closedby="any" (e.g., Safari)
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="archive-drawer-title"
      className="archive-drawer"
    >
      {entry && (
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-6 border-b border-[var(--hairline)] px-6 py-6 sm:px-9">
            <div className="min-w-0">
              <div className="font-mono-meta mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-[#b49d7d]">
                {entry.index && (
                  <span className="text-[#cfa470]">No. {entry.index}</span>
                )}
                {entry.index && <span aria-hidden="true">·</span>}
                <span>{entry.type}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#ebd2a7]">{entry.status}</span>
              </div>
              <h1
                id="archive-drawer-title"
                className="font-display text-3xl leading-[1.1] font-normal tracking-[-0.01em] text-[#f2e7d3] sm:text-[2.25rem]"
              >
                {entry.title}
              </h1>
            </div>

            <form method="dialog" className="shrink-0">
              <button
                type="submit"
                aria-label="Close reading drawer"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--hairline-strong)] text-[#c9baa3] transition-colors hover:border-[#cfa470] hover:bg-[#cfa470]/10 hover:text-[#f2e7d3]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          </div>

          {/* Scrollable Reading Body */}
          <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-8">
            {entry.epistemicLabel && (
              <p className="font-mono-meta mb-6 inline-block border border-[var(--hairline-amber)] bg-[#cfa470]/[0.06] px-3 py-1.5 text-[11px] tracking-[0.08em] text-[#ebd2a7]">
                Epistemic note — {entry.epistemicLabel}
              </p>
            )}

            <p className="text-[16px] leading-[1.78] text-[#e6d9c2] sm:text-[17px]">
              {entry.summary}
            </p>

            {entry.details && entry.details.length > 0 && (
              <div className="mt-7 space-y-4 border-t border-[var(--hairline)] pt-7">
                <h2 className="font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[#9a8a73]">
                  Archival Overview
                </h2>
                {entry.details.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-[1.8] text-[#c9baa3]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            {entry.keyQuestions && entry.keyQuestions.length > 0 && (
              <div className="mt-7 border-t border-[var(--hairline)] pt-7">
                <h2 className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.2em] text-[#9a8a73]">
                  {entry.id === "sakib-video-studio"
                    ? "Core Capabilities"
                    : "Questions This Entry Holds"}
                </h2>
                <ul className="space-y-3">
                  {entry.keyQuestions.map((q, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[14.5px] leading-[1.68] text-[#d6c8b0]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono-meta mt-[2px] text-[11px] text-[#cfa470]"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {entry.isPlaceholderLink && (
              <p className="mt-8 border-l border-[#cfa470]/45 pl-4 text-[13px] leading-[1.65] text-[#9a8a73]">
                Archival placeholder link: connect the finalized PDF manuscript
                URL in <code className="font-mono-meta text-[#c9baa3]">src/data/archive.ts</code> when ready to publish.
              </p>
            )}
          </div>

          {/* Sticky Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] bg-[#100e0b] px-6 py-5 sm:px-9">
            <a
              href={entry.href}
              target={entry.href.startsWith("http") ? "_blank" : undefined}
              rel={
                entry.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-flex items-center gap-2.5 border border-[#cfa470]/70 bg-[#cfa470]/12 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#f2e7d3] transition-colors hover:border-[#ebd2a7] hover:bg-[#cfa470]/22"
            >
              <FileText className="h-4 w-4 text-[#ebd2a7]" strokeWidth={1.6} />
              <span>
                {entry.id === "sakib-video-studio"
                  ? "Request Studio Access"
                  : entry.href.startsWith("http")
                  ? "Open on YouTube"
                  : "Read PDF"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" strokeWidth={1.6} />
            </a>

            <form method="dialog">
              <button
                type="submit"
                className="font-mono-meta px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[#9a8a73] transition-colors hover:text-[#f2e7d3]"
              >
                Close · Esc
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}
