"use client";
import dynamic from "next/dynamic";
import { useState } from "react";

// Loaded on first open: keeps the legal text out of the first load.
const TermsModal = dynamic(
  () => import("./terms.modal").then((m) => m.TermsModal),
  { ssr: false },
);

export const TermsTrigger = () => {
  const [open, setOpen] = useState(false);
  // Stays mounted after the first open, so the exit animation can play.
  const [used, setUsed] = useState(false);

  return (
    <>
      <button
        type="button"
        className="hover:text-foreground min-h-11 cursor-pointer"
        onClick={(e) => {
          // Safari does not focus clicked buttons; the modal returns focus here.
          e.currentTarget.focus();
          setUsed(true);
          setOpen(true);
        }}
      >
        Terms and Conditions
      </button>
      {used && <TermsModal open={open} closeAction={() => setOpen(false)} />}
    </>
  );
};
