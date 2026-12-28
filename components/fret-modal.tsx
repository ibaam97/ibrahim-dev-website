"use client";

import { createElement, useRef, useState } from "react";
import { fret } from "@/app/content";

// public/fret-room.js is the build of the fret repo. It only loads once
// someone opens the dialog, and that click is also what lets his guitar make a sound.
function loadFret() {
  if (document.querySelector("script[data-fret]")) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "/fret-room.js";
  script.dataset.fret = "";
  document.head.append(script);
}

export function FretModal({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function show() {
    loadFret();
    setOpen(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label="Play with Fret, a creature who learns guitar"
        className="group relative isolate block w-full max-w-[640px] cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_49%_60%,rgb(255_255_255/0.5),rgb(255_255_255/0.15)_38%,transparent_58%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        {children}
        <span
          aria-hidden="true"
          className="fret-hint absolute top-[9%] left-[49%] -translate-x-1/2 rounded-2xl bg-white px-4 py-2 text-[clamp(0.9rem,1.6vw,1.05rem)] font-bold whitespace-nowrap text-[#17110f] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-[8px] after:border-transparent after:border-t-white"
        >
          {fret.hint}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="fret-title"
        onClose={() => setOpen(false)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[calc(100dvh-32px)] w-[min(1120px,calc(100vw-32px))] scroll-pt-24 overflow-y-auto rounded-[28px] bg-hero px-(--pad) pb-(--pad) text-white [--pad:clamp(20px,4vw,48px)] backdrop:bg-black/60"
      >
        {/* Stays put while the rest scrolls, so Close is always in reach. */}
        <div className="sticky top-[calc(16px-var(--pad))] z-10 -mx-(--pad) mb-2 flex items-start justify-between gap-4 bg-hero px-(--pad) pt-(--pad) pb-4">
          <h2 id="fret-title" className="text-[clamp(2rem,4vw,3rem)] leading-none font-bold tracking-[-0.03em]">
            {fret.title}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-11 cursor-pointer rounded-full border-2 border-white px-4 font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Close
          </button>
        </div>
        <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
          <div className="min-w-0 flex-[1.4_1_420px]">
            {/* Fret stands about 0.88 × his width + 340px tall: the cap keeps him, and the title above him, on a laptop screen. */}
            {open &&
              createElement(
                "fret-room",
                { api: fret.api, className: "mx-auto block max-w-[max(340px,calc((100dvh-540px)*1.14))] [--fret-font:var(--font-body)] [--fret-shade:var(--hero-shade)] [--fret-wall:var(--hero-bg)]" },
                <div className="aspect-[570/500] w-full" />,
              )}
          </div>
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
            <p className="text-[clamp(1.1rem,1.6vw,1.25rem)] leading-[1.35] font-bold">{fret.lead}</p>
            <p>{fret.howToPlay}</p>
            <ul className="flex flex-col gap-4 border-t border-white/30 pt-5">
              {fret.points.map((point) => (
                <li key={point.title}>
                  <strong>{point.title}.</strong> {point.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
