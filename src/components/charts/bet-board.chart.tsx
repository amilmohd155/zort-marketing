"use client";
import { bets, sports, type Sport } from "@/data/bets";
import { cn, numberToCurrency } from "@/lib/utils";
import { PointerEvent, useRef } from "react";

const HEIGHT = 260;
const count = bets.length;
const biggest = Math.max(...bets.map((b) => Math.abs(b.net)));

export type Filter = Sport | "All";

export const filters: Filter[] = ["All", ...sports];

// Running balance for a filter: one point before the first bet, then one per bet.
export const series = (filter: Filter) => {
  let sum = 0;
  return [
    0,
    ...bets.map((b) => {
      if (filter === "All" || b.sport === filter)
        sum = Math.round((sum + b.net) * 100) / 100;
      return sum;
    }),
  ];
};

// One scale for every filter, so sports compare honestly.
const all = filters.flatMap(series);
const lo = Math.min(...all);
const hi = Math.max(...all);
const toY = (v: number) => 248 - ((v - lo) / (hi - lo)) * 236;
const toX = (i: number) => (i * 1000) / count;
const line = (values: number[]) =>
  "M" +
  values.map((v, i) => `${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(" L");

export const BetBoardChart = ({
  values,
  cur,
  active,
  filter,
  onScrub,
}: {
  values: number[];
  cur: number;
  active: number;
  filter: Filter;
  onScrub: (bet: number) => void;
}) => {
  const zero = toY(0).toFixed(1);
  const played = line(values.slice(0, cur + 1));
  const headX = `${(cur * 100) / count}%`;

  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const bet = Math.ceil(((e.clientX - box.left) / box.width) * count);
    onScrub(Math.min(count, Math.max(1, bet)));
  };

  // A finger may be scrolling the page: scrub only on a tap or a sideways drag.
  const start = useRef({ x: 0, y: 0 });
  const moved = (e: PointerEvent) => ({
    x: Math.abs(e.clientX - start.current.x),
    y: Math.abs(e.clientY - start.current.y),
  });

  return (
    <div
      onPointerDown={(e) => {
        start.current = { x: e.clientX, y: e.clientY };
        if (e.pointerType === "mouse") scrub(e);
      }}
      onPointerMove={(e) => {
        const { x, y } = moved(e);
        if (e.pointerType === "mouse" || (x > 8 && x > y)) scrub(e);
      }}
      onPointerUp={(e) => {
        const { x, y } = moved(e);
        if (e.pointerType !== "mouse" && x <= 8 && y <= 8) scrub(e);
      }}
      className="relative cursor-crosshair touch-pan-y"
    >
      <div className="relative h-[260px]">
        <svg
          data-draw
          viewBox={`0 0 1000 ${HEIGHT}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="Balance after each example bet"
          className="absolute inset-0 size-full overflow-visible"
        >
          <line
            x1="0"
            x2="1000"
            y1={zero}
            y2={zero}
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
            className="stroke-muted-foreground/50"
          />
          <path
            d={`${played} L${toX(cur).toFixed(1)} ${zero} L0 ${zero} Z`}
            className="fill-primary/20"
          />
          <path
            d={line(values)}
            fill="none"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            className="stroke-primary/30"
          />
          <path
            d={played}
            fill="none"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="stroke-secondary drop-shadow-[0_0_8px_var(--secondary)]"
          />
        </svg>
        <span
          aria-hidden
          className="bg-foreground/35 absolute inset-y-0 w-px"
          style={{ left: headX }}
        />
        <span
          aria-hidden
          className="bg-foreground ring-secondary/35 absolute -mt-2 -ml-2 size-4 rounded-full ring-6"
          style={{
            left: headX,
            top: `${(toY(values[cur]) / HEIGHT) * 100}%`,
          }}
        />
      </div>
      <div data-tape aria-hidden className="mt-4 flex h-24 origin-left gap-0.5">
        {bets.map((bet, k) => {
          const height = Math.max(
            6,
            Math.sqrt(Math.abs(bet.net) / biggest) * 48,
          );
          return (
            <span
              key={k}
              className={cn(
                "relative min-w-0 flex-1 transition-opacity duration-350",
                k >= cur && "opacity-35",
                filter !== "All" && bet.sport !== filter && "opacity-10",
              )}
            >
              <span
                title={numberToCurrency(bet.net)}
                className={cn(
                  "absolute inset-x-0 rounded-[3px]",
                  bet.net > 0 ? "bg-secondary" : "bg-destructive",
                  k === active && "ring-foreground ring-2",
                )}
                style={{ height, top: bet.net > 0 ? 48 - height : 50 }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
};
