"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { MenuIcon } from "../menu.icon";
import DesktopNav from "./desktop";
import MobileNav from "./mobile";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to(menuRef.current, {
        height: open ? "auto" : 0,
        duration: window.matchMedia(MOTION_OK).matches ? 0.3 : 0,
        overwrite: true,
      });
    },
    { dependencies: [open] },
  );

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        },
      );
    });
  });

  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" className="flex min-h-11 items-center">
          <Image
            src="/logo.png"
            width={793}
            height={320}
            alt="Zort home"
            className="h-auto w-20"
          />
        </Link>
        <DesktopNav />
        <MenuIcon open={open} setOpen={setOpen} />
      </div>
      {/* Absolute so closing it does not shift the anchor scroll target. */}
      <nav
        ref={menuRef}
        inert={!open}
        className="bg-background absolute inset-x-0 top-full h-0 overflow-hidden min-[900px]:hidden"
      >
        <MobileNav onClick={() => setOpen(false)} />
      </nav>
      <span
        ref={progressRef}
        aria-hidden="true"
        className="from-primary to-secondary absolute inset-x-0 -bottom-px h-0.5 origin-left [transform:scaleX(0)] bg-linear-to-r"
      />
    </header>
  );
};
