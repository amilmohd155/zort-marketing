const claims = [
  "Multi-slip scanning",
  "85% accuracy rate",
  "10,000+ bets tracked",
  "Team recognition soon",
];

export const MarqueeSection = () => {
  return (
    <section className="pb-14">
      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee text-muted-foreground flex w-max text-lg group-active:[animation-play-state:paused] group-[:hover]:[animation-play-state:paused] motion-reduce:animate-none">
          {/* 4 copies so half the track still fills wide screens during the -50% loop */}
          {Array.from({ length: 4 }, (_, copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0}
              className="flex flex-none gap-18 pr-18"
            >
              {claims.map((claim) => (
                <li key={claim} className="whitespace-nowrap">
                  {claim}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
