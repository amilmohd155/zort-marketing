"use client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { CloseButton } from "../buttons";

const required = (message: string) => z.string().trim().min(1, message);

const formSchema = z.object({
  firstName: required("Enter your first name"),
  lastName: required("Enter your last name"),
  email: z.string().trim().email("Enter a valid email"),
  subject: required("Enter a subject"),
  message: required("Enter a message"),
});

type FormData = z.infer<typeof formSchema>;

const fields = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Your email", autoComplete: "email", type: "email" },
  { name: "subject", label: "Subject", autoComplete: "off" },
] as const;

const fieldClass =
  "border-primary/50 bg-primary/20 focus-visible:border-secondary focus-visible:bg-primary/30 focus-visible:ring-secondary min-h-11 rounded-lg font-medium focus-visible:ring-2";
const labelClass = "text-muted-foreground text-[13px] font-semibold";

export const SupportForm = ({
  closeAction: close,
}: {
  closeAction: () => void;
}) => {
  const [status, setStatus] = useState("");
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  // There is no backend yet, so say so instead of claiming the message was sent.
  const onSubmit = () =>
    setStatus(
      "Sending is not set up yet. Write to us at info@gisanalytics.uk instead.",
    );

  return (
    <div className="bg-card text-card-foreground border-primary/30 shadow-primary/50 relative mx-auto min-h-0 w-full max-w-md overflow-y-auto overscroll-contain rounded-md border p-5 pb-4 scheme-dark shadow-2xl">
      <div className="border-foreground/30 flex flex-row items-start justify-between gap-4 border-b border-dashed pb-3.5">
        <div>
          <h2
            id="support-title"
            className="font-display wide text-3xl leading-tight font-bold"
          >
            Get in touch
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            You can reach us anytime
          </p>
        </div>
        <CloseButton onClick={close} />
      </div>

      <Form {...form}>
        <form
          method="post"
          noValidate
          onSubmit={form.handleSubmit(onSubmit, () => setStatus(""))}
          className="grid grid-cols-2 gap-3 pt-4"
        >
          {fields.map(({ name, label, ...input }, i) => (
            <FormField
              key={name}
              control={form.control}
              name={name}
              render={({ field }) => (
                <FormItem
                  className={
                    i < 2 ? "min-w-0 content-start gap-1" : "col-span-2 gap-1"
                  }
                >
                  <FormLabel className={labelClass}>{label}</FormLabel>
                  <FormControl>
                    <Input
                      {...input}
                      {...field}
                      data-autofocus={i === 0 || undefined}
                      className={fieldClass}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
          ))}
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="col-span-2 gap-1">
                <FormLabel className={labelClass}>How can we help?</FormLabel>
                <FormControl>
                  <Textarea
                    className={cn(fieldClass, "max-h-50 min-h-22")}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <div className="border-foreground/30 col-span-2 mt-1 flex flex-col gap-3 border-t border-dashed pt-4">
            <Button type="submit" size="pill" className="w-full cursor-pointer">
              Send message
            </Button>
            <p role="status" className="text-secondary text-center text-sm">
              {status}
            </p>
            <div
              aria-hidden="true"
              className="h-7.5 bg-[repeating-linear-gradient(90deg,var(--muted-foreground)_0_2px,transparent_2px_4px,var(--muted-foreground)_4px_5px,transparent_5px_9px,var(--muted-foreground)_9px_12px,transparent_12px_14px)] opacity-60 [@media(max-height:700px)]:hidden"
            />
          </div>
        </form>
      </Form>
    </div>
  );
};
