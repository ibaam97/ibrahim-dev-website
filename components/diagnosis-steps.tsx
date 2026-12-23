"use client";

import { useEffect, useRef, useState } from "react";
import { diagnosisSteps } from "@/app/content";

const STEP_MS = 900;
const LAST = diagnosisSteps.length - 1;

// Starts fully lit, so the text and the diagram are complete without
// JavaScript or with reduced motion. Otherwise, the first time it scrolls
// into view, the steps light up one at a time.
export function DiagnosisSteps() {
  const [at, setAt] = useState(LAST);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let step = 0;
        setAt(step);
        timer = setInterval(() => {
          step += 1;
          setAt(step);
          if (step >= LAST) clearInterval(timer);
        }, STEP_MS);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  return (
    <div ref={root} className="mt-[clamp(32px,4vw,56px)] flex flex-col gap-6">
      <h4 className="text-xl leading-tight font-bold">How a diagnosis stays safe</h4>
      <ol className="grid grid-cols-1 min-[801px]:grid-cols-5">
        {diagnosisSteps.map((step, i) => (
          <li key={step.title} className="flex gap-4 min-[801px]:block min-[801px]:pr-5">
            <div aria-hidden="true" className="flex flex-col items-center min-[801px]:mb-3.5 min-[801px]:flex-row">
              <span
                className={`box-border size-[22px] flex-none rounded-full border-[3px] border-accent transition-colors duration-300 ${
                  i <= at ? "bg-accent" : "bg-page"
                }`}
              />
              <span
                className={`w-[3px] flex-1 transition-colors duration-300 min-[801px]:h-[3px] min-[801px]:w-auto min-[801px]:-mr-5 ${
                  i === LAST ? "bg-transparent" : i < at ? "bg-accent" : "bg-rule"
                }`}
              />
            </div>
            <div className="pb-[22px] min-[801px]:pb-0">
              <p
                className={`mb-1 text-[18px] leading-snug font-bold transition-colors duration-300 ${
                  i === at ? "text-accent" : "text-ink"
                }`}
              >
                {step.title}
              </p>
              <p className="text-[15px] leading-[1.45] text-soft">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
