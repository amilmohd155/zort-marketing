"use client";
import { PropsWithChildren, useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
type Props = PropsWithChildren<{
  open: boolean;
  closeAction: () => void;
  labelledBy: string;
}>;

const hidden = {
  rotationX: 5,
  rotationY: 25,
  z: -100,
  opacity: 0,
  filter: "blur(10px)",
};
const shown = {
  rotationX: 0,
  rotationY: 0,
  z: 0,
  opacity: 1,
  filter: "blur(0px)",
};

export const Modal = ({ open, ...props }: Props) => {
  // Stays true after `open` turns false, until the exit animation ends.
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  return mounted ? (
    <Dialog {...props} open={open} onExited={() => setMounted(false)} />
  ) : null;
};

// showModal() makes the rest of the page inert, which traps focus natively.
const Dialog = ({
  open,
  onExited,
  closeAction: close,
  labelledBy,
  children,
}: Props & { onExited: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Read during the first render, before focus moves into the dialog.
  const [opener] = useState(() => document.activeElement as HTMLElement | null);

  // Tweens start from the current values, so reopening mid-exit just reverses.
  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) {
        if (!open) onExited();
        return;
      }
      // No inline opacity yet means this is the entrance.
      if (open && !panel.current!.style.opacity) {
        gsap.set(panel.current, hidden);
        gsap.set(scrim.current, { opacity: 0 });
      }
      gsap.to(scrim.current, {
        opacity: open ? 1 : 0,
        duration: open ? 0.5 : 0.25,
        overwrite: true,
      });
      gsap.to(panel.current, {
        ...(open ? shown : hidden),
        duration: open ? 0.5 : 0.25,
        ease: open ? "back.out(1.3)" : "power2.in",
        overwrite: true,
        onComplete: open ? undefined : onExited,
      });
    },
    { dependencies: [open] },
  );

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  // Runs after the exit animation; waits for the dialog to leave the DOM.
  useEffect(() => {
    const dialog = ref.current;
    return () => {
      setTimeout(() => {
        if (!dialog?.isConnected) opener?.focus({ preventScroll: true });
      });
    };
  }, [opener]);

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={close}
      className="fixed inset-0 z-[9999] flex size-full max-h-none max-w-none items-center justify-center overflow-hidden bg-transparent p-4 perspective-[500px] backdrop:bg-transparent"
    >
      <div
        ref={scrim}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => close()}
      />
      <div
        ref={panel}
        id="modal"
        className="text-foreground pointer-events-none relative mx-auto flex max-h-full w-full max-w-lg flex-col bg-transparent transform-3d *:pointer-events-auto"
      >
        {children}
      </div>
    </dialog>
  );
};
