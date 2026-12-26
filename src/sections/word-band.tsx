"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const line =
  "font-display w-max text-[clamp(56px,10vw,144px)] leading-[1.05] font-extrabold tracking-[-0.02em] whitespace-nowrap [font-stretch:125%]";

export const WordBand = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add(MOTION_OK, () => {
        const drift = (name: string, from: number, to: number) =>
          gsap.fromTo(
            `[data-line="${name}"]`,
            { xPercent: from },
            {
              xPercent: to,
              ease: "none",
              scrollTrigger: {
                trigger: ref.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        drift("solid", 0, -35);
        drift("outline", -35, 0);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="overflow-clip py-14">
      <div data-line="solid" className={line}>
        Snap it. Track it. Know it. Snap it. Track it. Know it.
      </div>
      <div
        data-line="outline"
        className={cn(
          line,
          "text-transparent [-webkit-text-stroke:2px_var(--primary)]",
        )}
      >
        Odds. Stake. Returns. Balance. Win rate. Odds. Stake.
      </div>
    </div>
  );
};
