"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export type LetterView = {
  url: string;
  alt: string;
  /** width / height of the scan */
  ratio: number;
  org?: string;
  note?: string;
};

type Labels = { open: string; prev: string; next: string; close: string };

/**
 * Letters and awards as paper scans at their own proportions: on a phone and
 * tablet a swipeable row of equal height, from lg a justified wall where
 * portrait letters and landscape diplomas share rows without cropping (the
 * last, unfinished row keeps its natural height). A click opens the viewer.
 */
const ThanksLettersGrid = ({
  letters,
  labels,
}: {
  letters: LetterView[];
  labels: Labels;
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const total = letters.length;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const go = useCallback(
    (step: number) => setIndex(i => (i + step + total) % total),
    [total]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [go]);

  const current = letters[index];

  return (
    <>
      <ul className="-mx-8 flex snap-x snap-mandatory scroll-px-8 items-start gap-3 overflow-x-auto px-8 pb-2 [scrollbar-width:none] md:gap-4 lg:mx-0 lg:flex-wrap lg:gap-x-4 lg:gap-y-9 lg:overflow-visible lg:px-0 lg:pb-0 xl:gap-x-5 [&::-webkit-scrollbar]:hidden">
        {letters.map((letter, i) => (
          <li
            key={letter.url}
            style={{ "--r": letter.ratio } as CSSProperties}
            className="w-[calc(var(--r)*220px)] min-w-0 shrink-0 snap-start md:w-[calc(var(--r)*300px)] lg:w-auto lg:shrink lg:grow-[var(--r)] lg:basis-[calc(var(--r)*210px)] xl:basis-[calc(var(--r)*260px)]"
          >
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${labels.open}: ${letter.alt}`}
              className="group flex w-full flex-col text-left"
            >
              <span
                style={{ aspectRatio: letter.ratio }}
                className="relative block w-full overflow-hidden rounded-[6px] bg-white shadow-[0_1px_2px_rgba(9,17,41,0.08),0_22px_44px_-30px_rgba(9,17,41,0.5)] ring-1 ring-dark/[0.06] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_2px_4px_rgba(9,17,41,0.06),0_34px_60px_-30px_rgba(9,17,41,0.55)] group-focus-visible:ring-2 group-focus-visible:ring-accent-strong"
              >
                <Image
                  src={letter.url}
                  alt={letter.alt}
                  fill
                  sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 440px"
                  className="object-cover"
                />
                <span
                  aria-hidden
                  className="absolute bottom-2.5 right-2.5 grid size-9 place-items-center rounded-full bg-dark/75 text-light opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <svg viewBox="0 0 20 20" className="size-4">
                    <path
                      d="M8.5 3.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm3.6 8.6 4.4 4.4M8.5 6.5v4M6.5 8.5h4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
              {(letter.org || letter.note) && (
                <span className="mt-3 flex flex-col gap-1 pr-1">
                  {letter.org && (
                    <span className="text-pretty text-[14px] font-semibold leading-[1.3] text-dark">
                      {letter.org}
                    </span>
                  )}
                  {letter.note && (
                    <span className="text-pretty text-[13px] leading-[1.4] text-dark/60">
                      {letter.note}
                    </span>
                  )}
                </span>
              )}
            </button>
          </li>
        ))}
        {/* soaks up the free space of the last row */}
        <li aria-hidden className="hidden lg:block lg:grow-[1000] lg:basis-0" />
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.alt}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#050a19]/95 p-0 text-light backdrop:bg-black/70"
        onClick={e =>
          e.target === e.currentTarget && dialogRef.current?.close()
        }
      >
        <div
          className="relative flex h-full flex-col"
          onTouchStart={e => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={e => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
            <p className="min-w-0 truncate text-[14px] font-medium text-white/70">
              <span className="tabular-nums text-light">
                {index + 1} / {total}
              </span>
              {(current?.org || current?.note) && (
                <>
                  <span className="mx-2 text-white/30">·</span>
                  {[current.org, current.note].filter(Boolean).join(" · ")}
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={labels.close}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="size-5">
                <path
                  d="m5 5 10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="relative mb-0 min-h-0 flex-1 md:mb-8">
            {current && (
              <Image
                key={current.url}
                src={current.url}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain px-2 md:px-24"
              />
            )}
          </div>
          {total > 1 && (
            <div className="flex items-center justify-center gap-3 px-4 py-4 md:absolute md:inset-x-0 md:top-1/2 md:-translate-y-1/2 md:justify-between md:px-6 md:py-0">
              {[
                { step: -1, label: labels.prev, d: "M12 4 6 10l6 6" },
                { step: 1, label: labels.next, d: "m8 4 6 6-6 6" },
              ].map(b => (
                <button
                  key={b.step}
                  type="button"
                  onClick={() => go(b.step)}
                  aria-label={b.label}
                  className="grid size-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-accent-strong md:size-14"
                >
                  <svg aria-hidden viewBox="0 0 20 20" className="size-5">
                    <path
                      d={b.d}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
};

export default ThanksLettersGrid;
