"use client";
import { LuX } from "react-icons/lu";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export const CloseButton = ({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <Button
      type="button"
      aria-label="Close"
      variant="ghost"
      size="icon"
      className={cn(
        "group size-11 cursor-pointer rounded-full md:size-12",
        className,
      )}
      onClick={onClick}
    >
      <LuX className="size-5 transition-transform duration-200 group-hover:rotate-180 md:size-8" />
    </Button>
  );
};
