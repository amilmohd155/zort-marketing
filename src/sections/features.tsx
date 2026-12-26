"use client";
import {
  BetBoardChart,
  Filter,
  filters,
  series,
} from "@/components/charts/bet-board.chart";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { bets } from "@/data/bets";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn, numberToCurrency } from "@/lib/utils";
import { useRef, useState } from "react";

const captions = [
  {
    label: "AI bet slip scanner",
    description: "Every bar in the tape started as one photo.",
  },
  {
    label: "Interactive dashboard",
    description: "Drag through your history and watch the balance move.",
  },
  {
    label: "Smart analytics",
    description: "Filter by sport to see which one pays.",
  },
  {
    label: "Secure and private",
    description: "Encrypted, and never sold or leased.",
  },
];

export const FeatureSection = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [values, setValues] = useState(() => series("All"));
  const [cur, setCur] = useState(bets.length);
  const [replaying, setReplaying] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const redraw = useRef<gsap.core.Tween>(null);
  const replayTween = useRef<gsap.core.Tween>(null);

  const { contextSafe } = useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // The wrapper is the trigger because it never transforms.
        const scrub = (start: string, end: string | (() => string)) => ({
          trigger: stage.current,
          start,
          end,
          scrub: true,
        });
        gsap.from("[data-tilt]", {
          opacity: 0.5,
          scale: 0.85,
          rotateX: 8,
          rotateY: -18,
          transformPerspective: 900,
          ease: "none",
          scrollTrigger: scrub(
            "top bottom",
            () => `+=${stage.current!.offsetHeight * 0.45}`,
          ),
        });
        // Done by the time a header link lands on the section, at any height.
        const section = stage.current!.closest("section");
        gsap.from("[data-tape]", {
          scaleX: 0,
          ease: "none",
          scrollTrigger: {
            ...scrub("top bottom", "top 80px"),
            endTrigger: section,
          },
        });
        // Clip rather than dash offset: dashes break with non-scaling strokes.
        gsap.fromTo(
          "[data-draw]",
          { clipPath: "inset(-10% 100% -10% -2%)" },
          {
            clipPath: "inset(-10% -2% -10% -2%)",
            ease: "none",
            scrollTrigger: {
              ...scrub("top 85%", "top 80px"),
              endTrigger: section,
            },
          },
        );
      });
    },
    { scope: stage },
  );

  const motionOk = () => window.matchMedia(MOTION_OK).matches;

  // contextSafe wraps at call time: wrapping during render trips react-hooks/refs.
  const pickSport = (next: Filter) =>
    contextSafe(() => {
      if (next === filter) return;
      setFilter(next);
      redraw.current?.kill();
      const to = series(next);
      if (!motionOk()) return setValues(to);
      // Start from what is on screen, so a quick second pick does not jump.
      const from = values;
      const progress = { t: 0 };
      redraw.current = gsap.to(progress, {
        t: 1,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () =>
          setValues(to.map((v, i) => from[i] + (v - from[i]) * progress.t)),
      });
    })();

  const stopReplay = () => {
    replayTween.current?.kill();
    setReplaying(false);
  };

  const scrubTo = (bet: number) => {
    stopReplay();
    setCur(bet);
  };

  const replay = () =>
    contextSafe(() => {
      stopReplay();
      if (!motionOk()) return setCur(bets.length);
      const playhead = { bet: 1 };
      setCur(1);
      setReplaying(true);
      replayTween.current = gsap.to(playhead, {
        bet: bets.length,
        duration: (bets.length - 1) * 0.09,
        ease: "none",
        onUpdate: () => setCur(Math.floor(playhead.bet)),
        onComplete: () => setReplaying(false),
      });
    })();

  const matches = (i: number) => filter === "All" || bets[i].sport === filter;
  // The slip follows the filter: latest matching bet up to the playhead, else the first one.
  let active = cur - 1;
  while (active >= 0 && !matches(active)) active--;
  if (active < 0) active = bets.findIndex((_, i) => matches(i));

  const { sport, net } = bets[active];
  const stake = net > 0 ? 10 : -net;
  const result = `${net > 0 ? "Won" : "Lost"} ${numberToCurrency(Math.abs(net))}`;
  const balance = Math.round(values[cur] * 100) / 100 || 0;

  const shown = bets.filter((_, i) => matches(i));
  const winRate = (shown.filter((b) => b.net > 0).length / shown.length) * 100;
  const profit = series(filter)[bets.length];
  const stats = [
    ["Bets shown", shown.length],
    ["Win rate", `${winRate.toFixed(1)}%`],
    ["Profit", `${profit > 0 ? "+" : ""}${numberToCurrency(profit)}`],
  ];

  return (
    <section id="features" className="relative py-30">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-[600px]">
            <h2 className="section-title">
              See what your betting is really doing
            </h2>
          </Reveal>
          <div
            role="group"
            aria-label="Filter by sport"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <Button
                key={f}
                size="pill"
                variant="outline"
                aria-pressed={f === filter}
                onClick={() => pickSport(f)}
                className="aria-pressed:bg-foreground aria-pressed:text-background dark:aria-pressed:bg-foreground dark:aria-pressed:hover:bg-foreground/90"
              >
                {f === "All" ? "All sports" : f}
              </Button>
            ))}
          </div>
        </div>

        <div ref={stage}>
          <div
            data-tilt
            className="shadow-primary/40 grid gap-9 rounded-[32px] bg-[radial-gradient(120%_90%_at_20%_0%,color-mix(in_oklab,var(--primary)_30%,var(--background)),var(--background)_60%)] p-[clamp(18px,3vw,40px)] shadow-2xl min-[901px]:grid-cols-[minmax(0,1fr)_260px]"
          >
            <div className="flex min-w-0 flex-col gap-3.5">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                <span
                  className={cn(
                    "font-display wide text-[clamp(44px,7vw,88px)] font-[750] tracking-[-0.03em] tabular-nums",
                    balance < 0 && "text-destructive",
                  )}
                >
                  {numberToCurrency(balance)}
                </span>
                <span className="text-muted-foreground">
                  {filter === "All" ? "balance" : `${filter} profit`} after bet{" "}
                  {cur} of {bets.length}
                </span>
              </div>
              <span className="font-semibold min-[901px]:hidden">
                {sport}: {result}
              </span>
              <BetBoardChart
                values={values}
                cur={cur}
                active={active}
                filter={filter}
                onScrub={scrubTo}
              />
              <label className="text-muted-foreground flex flex-col gap-1.5 text-sm">
                Drag through your bets
                <input
                  type="range"
                  min={1}
                  max={bets.length}
                  value={cur}
                  aria-valuetext={`Bet ${cur} of ${bets.length}, ${numberToCurrency(balance)}`}
                  onChange={(e) => scrubTo(Number(e.target.value))}
                  className="accent-secondary min-h-11 w-full"
                />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button size="pill" onClick={replay}>
                  Replay all bets
                </Button>
                <span className="text-muted-foreground text-[13px]">
                  Example data, not real results
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4.5">
              <div
                aria-live={replaying ? "off" : "polite"}
                className="flex rotate-2 flex-col gap-2.5 rounded-md bg-zinc-100 px-4.5 py-5.5 text-zinc-900"
              >
                <strong className="font-display wide text-[22px]">
                  {sport}
                </strong>
                <span className="border-b border-dashed border-zinc-500 pb-2.5 text-zinc-600">
                  Bet {active + 1} of {bets.length}
                </span>
                <div className="flex justify-between gap-3">
                  <span className="text-zinc-600">Stake</span>
                  <strong>{numberToCurrency(stake)}</strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-zinc-600">Returned</span>
                  <strong>{numberToCurrency(net > 0 ? stake + net : 0)}</strong>
                </div>
                <strong
                  className={cn(
                    "font-display wide border-t border-dashed border-zinc-500 pt-2.5 text-[34px]",
                    net > 0 ? "text-emerald-700" : "text-red-700",
                  )}
                >
                  {result}
                </strong>
              </div>
              <dl className="flex flex-col gap-2 text-[15px]">
                {stats.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-6">
          {captions.map(({ label, description }) => (
            <div
              key={label}
              className="border-primary flex flex-col gap-1.5 border-t-2 pt-3.5"
            >
              <h3 className="font-display wide text-[19px] font-bold">
                {label}
              </h3>
              <p className="text-muted-foreground text-[15px] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
