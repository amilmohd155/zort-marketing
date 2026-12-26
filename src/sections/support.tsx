import { SupportTrigger } from "@/components/modals/support.trigger";
import { Reveal } from "@/components/reveal";

export const Support = () => {
  return (
    <section id="support" className="border-border border-t py-24">
      <div className="wrap flex flex-col items-start gap-4">
        <Reveal>
          <h2 className="section-title">Still stuck?</h2>
        </Reveal>
        <p className="text-muted-foreground leading-relaxed">
          Send us a message, or email{" "}
          <a
            href="mailto:info@gisanalytics.uk"
            className="text-foreground underline"
          >
            info@gisanalytics.uk
          </a>
          .
        </p>
        <SupportTrigger />
      </div>
    </section>
  );
};
