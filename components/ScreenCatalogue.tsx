"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import type { Screen } from "@/lib/projects";

const pad = (n: number) => String(n).padStart(2, "0");

// ─── Thumbnail ───────────────────────────────────────────────────────────────
// App screens fill a 16:10 frame anchored to the top (where the UI starts);
// phone shots, charts and diagrams are letterboxed so they're never cropped.
const Thumb = ({
  screen,
  index,
  lead,
  onOpen,
}: {
  screen: Screen;
  index: number;
  lead: boolean;
  onOpen: (i: number) => void;
}) => {
  const contain = screen.device === "mobile" || screen.fit === "contain";
  return (
    <figure className={lead ? "md:col-span-2" : undefined}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open “${screen.title}” full size`}
        className="group relative block w-full overflow-hidden rounded-lg border border-line bg-surface-raised transition-colors hover:border-line-strong"
      >
        <div className="relative aspect-[16/10]">
          <Image
            src={screen.src}
            alt={screen.alt}
            fill
            sizes={lead ? "(min-width: 1024px) 1100px, 100vw" : "(min-width: 768px) 550px, 100vw"}
            className={contain ? "object-contain p-4" : "object-cover object-top"}
            priority={lead}
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 rounded border border-line bg-canvas/80 p-1.5 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <FiMaximize2 className="h-3.5 w-3.5" />
        </span>
      </button>
      <figcaption className="mt-3 max-w-prose">
        <p className="flex items-baseline gap-2">
          <span className="font-mono text-xs text-accent">{pad(index + 1)}</span>
          <span className="font-display font-semibold text-ink">{screen.title}</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{screen.caption}</p>
      </figcaption>
    </figure>
  );
};

// ─── Catalogue + lightbox ────────────────────────────────────────────────────
const ScreenCatalogue = ({ screens, title }: { screens: Screen[]; title: string }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const open = useCallback((i: number) => {
    setActive(i);
    dialogRef.current?.showModal();
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) =>
      setActive((i) => (i === null ? i : (i + delta + screens.length) % screens.length)),
    [screens.length],
  );

  // Lock page scroll while the lightbox is open.
  useEffect(() => {
    if (active === null) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [active]);

  const current = active === null ? null : screens[active];

  return (
    <>
      <div className="grid gap-x-5 gap-y-10 md:grid-cols-2">
        {screens.map((screen, i) => (
          <Thumb key={screen.src} screen={screen} index={i} lead={i === 0} onOpen={open} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${title} screens`}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-full max-h-none w-full max-w-none bg-canvas/95 p-0 text-ink backdrop:bg-canvas/80"
      >
        {current && active !== null && (
          <div
            className="flex h-full flex-col px-4 py-4 sm:px-8 sm:py-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-sm text-ink-muted" aria-live="polite">
                <span className="text-accent">{pad(active + 1)}</span> / {pad(screens.length)}
                <span className="mx-2 text-ink-faint">·</span>
                <span className="text-ink">{current.title}</span>
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-md border border-line-strong p-2 text-ink transition-colors hover:border-ink-muted"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative my-4 min-h-0 flex-1"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                quality={90}
                className="object-contain"
              />
            </div>

            <div className="flex items-start justify-between gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screen"
                className="shrink-0 rounded-md border border-line-strong p-2.5 text-ink transition-colors hover:border-ink-muted"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <p className="max-w-prose text-center text-sm leading-relaxed text-ink-soft">
                {current.caption}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screen"
                className="shrink-0 rounded-md border border-line-strong p-2.5 text-ink transition-colors hover:border-ink-muted"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
};

export default ScreenCatalogue;
