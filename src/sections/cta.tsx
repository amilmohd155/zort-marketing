import { FanIn } from "@/components/fan-in";
import { PropsWithChildren } from "react";

import { DownloadButton } from "@/components/buttons";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const Phone = ({
  label,
  className,
  children,
}: PropsWithChildren<{ label: string; className?: string }>) => (
  <div
    role="img"
    aria-label={label}
    className={cn(
      "flex h-[520px] flex-col gap-[1.1em] rounded-[2.4em] border-2 border-zinc-700 bg-black px-[1.1em] py-[2.4em] text-left text-[clamp(6.5px,2.1vw,8px)] sm:text-[clamp(8px,1.1vw,14px)]",
      className,
    )}
  >
    {children}
  </div>
);

const Row = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) => (
  <div className="flex justify-between gap-[0.5em]">
    <span className="text-muted-foreground">{label}</span>
    <strong className={cn("whitespace-nowrap", className)}>{value}</strong>
  </div>
);

const sports = [
  { name: "Football", share: "45%", width: "w-[45%]" },
  { name: "Basketball", share: "30%", width: "w-[30%]" },
  { name: "F1", share: "25%", width: "w-1/4" },
];

export const CTA = () => {
  return (
    <section
      id="get"
      className="from-primary/35 overflow-clip bg-radial-[ellipse_70%_80%_at_50%_100%] to-transparent to-70% pt-30"
    >
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <Reveal>
          <h2 className="section-title max-w-[720px]">
            Your next slip is the first entry
          </h2>
        </Reveal>
        <DownloadButton />
        <FanIn className="flex h-[clamp(260px,38vw,460px)] w-full items-start justify-center">
          <div className="w-[29%] max-w-[220px] flex-none">
            <Phone
              label="Zort home screen"
              className="translate-y-14 -rotate-9"
            >
              <strong className="font-display wide text-[1.6em] whitespace-nowrap">
                Bet tracker
              </strong>
              <Row label="Total bets" value="48" />
              <Row label="Win rate" value="17.0%" />
              <Row label="Balance" value="£680.60" />
              <span className="bg-primary mt-[1em] flex min-h-[3em] items-center justify-center rounded-full font-semibold">
                Add new bet
              </span>
            </Phone>
          </div>
          <div className="z-10 w-[33%] max-w-[250px] flex-none">
            <Phone label="Zort balance screen">
              <span className="text-muted-foreground text-center">
                Total balance
              </span>
              <span className="text-center">
                <span className="font-display wide text-[2.4em] font-bold">
                  £680.60
                </span>
              </span>
              <svg viewBox="0 0 240 110" className="text-primary w-full">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  points="0,96 30,102 62,78 95,84 128,56 160,66 196,30 240,14"
                />
              </svg>
              <Row
                label="Best win"
                value="£145.50"
                className="text-emerald-500"
              />
              <Row
                label="Worst loss"
                value="-£50.00"
                className="text-destructive"
              />
            </Phone>
          </div>
          <div className="w-[29%] max-w-[220px] flex-none">
            <Phone
              label="Zort statistics screen"
              className="translate-y-14 rotate-9"
            >
              <strong className="font-display wide text-[1.6em]">
                Statistics
              </strong>
              {sports.map((sport) => (
                <div key={sport.name} className="flex flex-col gap-[1.1em]">
                  <Row label={sport.name} value={sport.share} />
                  <div className="bg-muted h-[0.7em] rounded-full">
                    <div
                      className={cn(
                        "bg-primary h-full rounded-full",
                        sport.width,
                      )}
                    />
                  </div>
                </div>
              ))}
            </Phone>
          </div>
        </FanIn>
      </div>
    </section>
  );
};
