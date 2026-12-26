"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const steps = [
  {
    label: "Open Zort",
    description: "No sign-up needed. Point your camera at a slip.",
  },
  {
    label: "Take a photo",
    description: "Printed slips and screenshots both work.",
  },
  {
    label: "Check the details",
    description: "Odds, stake and return are filled in for you.",
  },
  {
    label: "Follow your results",
    description: "Each bet lands in your dashboard and history.",
  },
];

// The pinned query must match the pinned layout classes below.
const queries = {
  pinned: `(min-width: 900px) and (min-height: 640px) and ${MOTION_OK}`,
  narrow: "(max-width: 899.98px)",
  motion: MOTION_OK,
};

export const HowitWorksSection = () => {
  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<ScrollTrigger>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const section = ref.current!;
      const q = gsap.utils.selector(section);

      // Phone swing and progress rail, both scrubbed by the same trigger.
      const swing = (scrollTrigger: ScrollTrigger.Vars) =>
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger })
          .fromTo(
            q("[data-rail]"),
            { scaleY: 0 },
            { scaleY: 1, duration: 1 },
            0,
          )
          .fromTo(
            q("[data-tilt]"),
            { rotation: -7 },
            {
              keyframes: [
                { rotation: 4, duration: 0.35 },
                { rotation: -4, duration: 0.3 },
                { rotation: 5, duration: 0.35 },
              ],
            },
            0,
          )
          .fromTo(
            q("[data-tilt]"),
            { scale: 0.9 },
            {
              keyframes: [
                { scale: 1, duration: 0.35 },
                { scale: 1.04, duration: 0.65 },
              ],
            },
            0,
          );

      gsap.matchMedia().add(queries, (context) => {
        const { pinned, narrow, motion } = context.conditions!;

        if (pinned) {
          pinRef.current = swing({
            trigger: section,
            pin: q("[data-pin]")[0],
            start: "top top",
            end: "+=150%",
            scrub: true,
            // Refresh before the triggers below, which depend on the pin spacing.
            refreshPriority: 1,
            onUpdate: ({ progress }) =>
              setActive(Math.min(3, Math.floor(progress * 4))),
          }).scrollTrigger!;
          return () => {
            pinRef.current = null;
          };
        }

        if (narrow) {
          q("[data-step]").forEach((step, i) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 80%",
              onEnter: () => setActive(i),
              onLeaveBack: () => setActive(Math.max(0, i - 1)),
            });
          });
          if (motion)
            swing({
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            });
        }
      });
    },
    { scope: ref },
  );

  // The pin adds height after the browser has jumped to a #hash.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target || !pinRef.current) return;
    const timer = setTimeout(
      () => target.scrollIntoView({ behavior: "instant" }),
      100,
    );
    return () => clearTimeout(timer);
  }, []);

  const pick = (index: number) => {
    const pin = pinRef.current;
    if (!pin) return setActive(index);
    // Scroll to the step so onUpdate does not undo the click.
    window.scrollTo({
      top: pin.start + ((pin.end - pin.start) * (index + 0.5)) / 4,
    });
  };

  return (
    <section ref={ref} id="how-it-works" className="bg-surface">
      <div
        data-pin
        className="bg-surface py-16 max-[900px]:pt-0 [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:flex [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:h-screen [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:items-center [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:pt-28 [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:pb-6"
      >
        <div className="wrap flex flex-col gap-6 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-14">
          <div className="relative flex flex-col gap-3 [@media(min-width:900px)_and_(max-height:760px)]:gap-1">
            <span
              data-rail
              aria-hidden
              className="bg-primary absolute inset-y-0 -left-[18px] w-0.5 origin-top [transform:scaleY(0)]"
            />
            <h2 className="section-title mb-4">
              From paper to profit and loss
            </h2>
            {steps.map((step, i) => (
              <button
                key={step.label}
                type="button"
                data-step
                aria-pressed={active === i}
                onClick={() => pick(i)}
                className={cn(
                  "grid cursor-pointer grid-cols-[52px_minmax(0,1fr)] content-center gap-2 py-3.5 text-left transition-opacity duration-300 max-[900px]:min-h-[24vh] [@media(min-width:900px)_and_(max-height:760px)]:py-2",
                  active !== i && "opacity-60",
                )}
              >
                <span
                  className={cn(
                    "font-display wide text-[32px] font-bold",
                    active === i ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-display wide text-2xl font-semibold">
                    {step.label}
                  </span>
                  <span className="text-foreground/80 leading-normal">
                    {step.description}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="bg-surface flex justify-center max-[900px]:sticky max-[900px]:top-[73px] max-[900px]:z-10 max-[900px]:order-first max-[900px]:-mx-6 max-[900px]:pt-11 max-[900px]:pb-4">
            <div data-tilt aria-hidden>
              <div className="shadow-primary/45 relative h-[560px] w-[290px] overflow-hidden rounded-[36px] border-2 border-zinc-700 bg-black px-3.5 py-4.5 shadow-[0_40px_80px_-30px] max-[900px]:h-[clamp(340px,44vh,420px)] [@media(min-width:900px)_and_(min-height:640px)_and_(prefers-reduced-motion:no-preference)]:h-[min(560px,100vh-176px)]">
                <div
                  key={active}
                  className="animate-in fade-in slide-in-from-bottom-4 h-full duration-400 motion-reduce:animate-none"
                >
                  <Screen step={active} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Row = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) => (
  <div className="flex justify-between gap-3">
    <span className="text-muted-foreground">{label}</span>
    <span className={cn("font-semibold whitespace-nowrap", className)}>
      {value}
    </span>
  </div>
);

// Drawn app screens, one per step.
const Screen = ({ step }: { step: number }) => {
  const fakeButton = cn(buttonVariants({ size: "pill" }));

  if (step === 0)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-5">
        <Image
          src="/logo.png"
          alt=""
          width={787}
          height={317}
          className="h-auto w-[130px]"
        />
        <span className={fakeButton}>Scan a slip</span>
      </div>
    );

  if (step === 1)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-6">
        <div className="border-primary relative flex h-[min(300px,62%)] w-[200px] items-center justify-center rounded-[18px] border-3">
          <div className="h-3/4 w-[140px] rounded-[3px] bg-[repeating-linear-gradient(var(--color-zinc-100)_0_14px,var(--color-zinc-400)_14px_17px)]" />
          <span className="bg-secondary shadow-secondary/45 animate-sweep absolute -inset-x-1.5 top-0 h-[3px] shadow-[0_0_22px_6px] motion-reduce:hidden" />
        </div>
        <span className="bg-foreground ring-foreground size-14 rounded-full border-[5px] border-black ring-3" />
      </div>
    );

  if (step === 2)
    return (
      <div className="flex flex-col gap-4.5 pt-10 text-[15px] max-[900px]:pt-2">
        <h3 className="font-display wide text-2xl font-bold">Bet details</h3>
        <Row label="Selection" value="Harbour FC" />
        <Row label="Odds" value="3.40" />
        <Row label="Stake" value="£10.00" />
        <Row label="Returns" value="£34.00" className="text-secondary" />
        <span className={fakeButton}>Save bet</span>
      </div>
    );

  return (
    <div className="flex flex-col gap-4 pt-10 text-sm max-[900px]:pt-2">
      <span className="text-muted-foreground">Total balance</span>
      <span className="font-display wide text-4xl font-bold">£680.60</span>
      <Row label="Total bets" value="48" />
      <Row label="Win rate" value="17.0%" />
      <div className="flex flex-col gap-1 rounded-[14px] bg-blue-950 p-3">
        <strong>Harbour FC to win</strong>
        <span className="text-blue-200">£10.00 at 3.40</span>
        <span className="text-blue-200">Returns £34.00, pending</span>
      </div>
    </div>
  );
};
