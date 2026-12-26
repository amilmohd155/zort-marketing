"use client";

import { useRef } from "react";
import { DownloadButton } from "@/components/buttons";
import { Button } from "@/components/ui/button";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { numberToCurrency } from "@/lib/utils";

const slipRows = [
  { label: "Odds", value: "3.40" },
  { label: "Stake", value: numberToCurrency(10) },
  { label: "Returns", value: numberToCurrency(34) },
];

export const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scanRef = useRef<gsap.core.Timeline>(null);

  // The markup is the finished state; the timeline rewinds it and plays the scan.
  useGSAP(
    () => {
      gsap.matchMedia(sectionRef).add(MOTION_OK, () => {
        scanRef.current = gsap
          .timeline()
          .set("[data-sweep]", { opacity: 1 }, 0.5)
          .to(
            "[data-sweep]",
            { top: "100%", duration: 1.4, ease: "power1.inOut" },
            0.5,
          )
          .set("[data-sweep]", { opacity: 0 }, 1.9)
          .to(
            "[data-chip]",
            {
              keyframes: {
                "0%": { left: "24%", top: "46%", opacity: 0 },
                "15%": { opacity: 1 },
                "80%": { opacity: 1 },
                "100%": { left: "72%", top: "66%", opacity: 0 },
              },
              duration: 0.8,
              stagger: 0.14,
            },
            1.9,
          )
          .from("[data-highlight]", { opacity: 0, duration: 0.4 }, 1.9)
          .from(
            "[data-total]",
            { textContent: 47, snap: { textContent: 1 }, duration: 0.01 },
            3,
          )
          .from(
            "[data-bet]",
            {
              opacity: 0,
              x: -60,
              scale: 0.9,
              duration: 0.6,
              ease: "power3.out",
            },
            3,
          );

        const scrollOut = (name: string, vars: gsap.TweenVars) =>
          gsap.to(`[data-out="${name}"] > *`, {
            ...vars,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current!.querySelector(
                `[data-out="${name}"]`,
              ),
              start: "top top",
              end: "90% top",
              scrub: true,
            },
          });
        scrollOut("text", { y: -70, opacity: 0.15 });
        scrollOut("visual", { y: 90, scale: 0.88, rotation: 4 });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      className="bg-[radial-gradient(ellipse_60%_70%_at_75%_45%,color-mix(in_oklab,var(--primary)_20%,transparent),transparent_70%)] pt-18 pb-14"
    >
      <div className="wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div data-out="text">
          <div className="flex flex-col items-start gap-7">
            <h1 className="font-display wide text-[clamp(44px,6.4vw,84px)] leading-[0.98] font-bold tracking-[-0.03em] text-balance">
              <span className="block">Snap the slip.</span>{" "}
              <span className="block">Know your numbers.</span>
            </h1>
            <p className="text-muted-foreground max-w-[440px] text-[19px] leading-[1.65]">
              Zort reads your bet slip from a photo and keeps your balance, win
              rate and history up to date.
            </p>
            <DownloadButton />
          </div>
        </div>

        <div data-out="visual">
          <div className="flex flex-col items-center gap-5">
            <div className="relative flex w-full items-center justify-center gap-[clamp(8px,2vw,28px)]">
              {slipRows.map(({ label, value }) => (
                <span
                  key={label}
                  data-chip
                  aria-hidden="true"
                  className="bg-primary pointer-events-none absolute top-[58%] left-[72%] z-10 -translate-1/2 rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap opacity-0"
                >
                  {label} {value}
                </span>
              ))}

              <div className="motion-safe:animate-float relative flex w-[clamp(140px,18vw,210px)] flex-none -rotate-4 flex-col gap-1 rounded-sm bg-zinc-100 px-2.5 py-4 text-[13px] text-zinc-900">
                <strong className="px-2 text-[15px]">Bet slip</strong>
                <span className="border-b border-dashed border-zinc-500 px-2 pb-2">
                  Harbour FC to win
                </span>
                {slipRows.map(({ label, value }) => (
                  <div
                    key={label}
                    className="relative isolate flex justify-between px-2 py-1.5"
                  >
                    <span
                      data-highlight
                      aria-hidden="true"
                      className="ring-primary absolute inset-0 -z-10 rounded-md bg-blue-100 ring-1 ring-inset"
                    />
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
                <span
                  aria-hidden="true"
                  className="mx-2 mt-2 h-7 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_7px,transparent_7px_9px)]"
                />
                <span
                  data-sweep
                  aria-hidden="true"
                  className="bg-secondary absolute -inset-x-1.5 top-0 h-[3px] opacity-0 shadow-[0_0_22px_6px_color-mix(in_oklab,var(--secondary)_45%,transparent)]"
                />
              </div>

              <div
                className="motion-safe:animate-float flex w-[clamp(170px,22vw,270px)] flex-none flex-col gap-3.5 rounded-[36px] border-2 border-zinc-700 bg-black px-3.5 py-4.5 text-[13px] shadow-[0_40px_80px_-30px_color-mix(in_oklab,var(--primary)_45%,transparent)]"
                style={{ animationDelay: "-3s" }}
              >
                <span className="text-muted-foreground">Total balance</span>
                <span className="font-display wide text-[clamp(26px,3vw,36px)] font-bold">
                  {numberToCurrency(680.6)}
                </span>
                <svg
                  viewBox="0 0 240 80"
                  role="img"
                  aria-label="Balance rising over time"
                  className="stroke-primary w-full"
                >
                  <polyline
                    fill="none"
                    strokeWidth="3"
                    points="0,68 30,72 62,54 95,58 128,38 160,44 196,20 240,10"
                  />
                </svg>
                <div className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Total bets</span>
                  <span data-total className="font-semibold whitespace-nowrap">
                    48
                  </span>
                </div>
                <div
                  data-bet
                  className="flex flex-col gap-1 rounded-[14px] bg-blue-950 p-3"
                >
                  <strong>Harbour FC to win</strong>
                  <span className="text-blue-200">
                    {numberToCurrency(10)} at 3.40
                  </span>
                  <span className="text-blue-200">
                    Returns {numberToCurrency(34)}, pending
                  </span>
                </div>
              </div>
            </div>

            <Button
              size="pill"
              variant="outline"
              className="motion-reduce:hidden"
              onClick={() => scanRef.current?.restart()}
            >
              Scan it again
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
