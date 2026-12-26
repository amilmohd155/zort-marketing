"use client";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { useState } from "react";

// Loaded on first open: keeps the form libraries out of the first load.
const SupportModal = dynamic(
  () => import("./support.modal").then((m) => m.SupportModal),
  { ssr: false },
);

export const SupportTrigger = () => {
  const [open, setOpen] = useState(false);
  // Stays mounted after the first open, so the exit animation can play.
  const [used, setUsed] = useState(false);

  return (
    <>
      <Button
        size="pill"
        aria-haspopup="dialog"
        onClick={(e) => {
          e.currentTarget.focus(); // Safari does not focus clicked buttons
          setUsed(true);
          setOpen(true);
        }}
        className="cursor-pointer active:scale-96"
      >
        Write to us
      </Button>
      {used && <SupportModal closeAction={() => setOpen(false)} open={open} />}
    </>
  );
};
