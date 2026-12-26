"use client";
import { ScrollTrigger } from "@/lib/gsap";
import { ComponentProps } from "react";

// Opening changes the page height, so the scroll triggers below must move.
export const RefreshDetails = (props: ComponentProps<"details">) => (
  <details {...props} onToggle={() => ScrollTrigger.refresh()} />
);
