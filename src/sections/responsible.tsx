import { Reveal } from "@/components/reveal";

export const Responsible = () => {
  return (
    <section className="bg-band py-12">
      <div className="wrap grid items-start gap-4 min-[900px]:grid-cols-2 min-[900px]:gap-14">
        <Reveal>
          <h2 className="font-display wide text-[28px] font-bold">
            18+. Bet with your eyes open.
          </h2>
        </Reveal>
        <p className="text-muted-foreground leading-relaxed">
          Tracking shows what you spend and win. It does not improve your odds.
          If gambling stops being fun, the National Gambling Helpline is free
          and open 24 hours in Great Britain:{" "}
          <a href="tel:08088020133" className="text-foreground underline">
            0808 8020 133
          </a>
          .
        </p>
      </div>
    </section>
  );
};
