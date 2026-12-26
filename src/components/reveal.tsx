"use client";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { PropsWithChildren, useRef } from "react";

const from = {
  up: { y: 70 },
  left: { x: -80 },
  right: { x: 80 },
};

// Scroll-linked entrance: progress runs while the element enters the viewport.
export const Reveal = ({
  children,
  className,
  direction = "up",
}: PropsWithChildren<{
  className?: string;
  direction?: keyof typeof from;
}>) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(ref.current!.firstElementChild, {
          ...from[direction],
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      <div>{children}</div>
    </div>
  );
};
