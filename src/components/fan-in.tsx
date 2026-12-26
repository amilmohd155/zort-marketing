"use client";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { PropsWithChildren, useRef } from "react";

// Fans three children out from the middle one as they scroll into view.
export const FanIn = ({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const [left, middle, right] = ref.current!.children;
        // Offsets from each child's resting place.
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: ref.current,
              start: "20% bottom",
              end: "bottom bottom",
              scrub: true,
            },
          })
          .from(left, { xPercent: 105, y: 80, rotation: 9, opacity: 0 }, 0)
          .from(middle, { y: 140, scale: 0.85 }, 0)
          .from(right, { xPercent: -105, y: 80, rotation: -9, opacity: 0 }, 0);
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
