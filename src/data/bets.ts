export const sports = ["Football", "Basketball", "F1"] as const;

export type Sport = (typeof sports)[number];

type Bet = { sport: Sport; net: number };

// 47 settled example bets: 8 wins, biggest +145.50, worst -50, ending at 680.60.
const wins: Record<number, number> = {
  2: 98,
  7: 132.5,
  19: 76,
  22: 141,
  27: 145.5,
  36: 118,
  38: 104,
};
const want = [21, 14, 12];
const got = [0, 0, 0];

export const bets: Bet[] = Array.from({ length: 47 }, (_, i) => {
  // Spread the sports evenly: take whichever is furthest behind its share.
  const gap = want.map((w, k) => (w * (i + 1)) / 47 - got[k]);
  const k = gap.indexOf(Math.max(...gap));
  got[k]++;
  const net =
    wins[i] ?? (i === 45 ? 0 : i === 11 ? -50 : -[5, 5, 10, 5, 5, 5][i % 6]);
  return { sport: sports[k], net };
});

// Bet 46 is the eighth win: whatever lands the total on 680.60.
bets[45].net =
  Math.round((680.6 - bets.reduce((sum, b) => sum + b.net, 0)) * 100) / 100;
