/**
 * The one-change table behind /fix-my-coffee. Deterministic on purpose: no AI
 * call, no database write, nothing to rate-limit. It follows the same logic as
 * the coach prompt in routes/dialin.ts (immersion brews fix extraction with
 * time, everything else with grind; body problems are fixed with dose), and the
 * moka pot answers follow the /moka-pot guide.
 */
export const FIX_METHODS = [
  { key: "espresso", label: "Espresso", guide: "/how-to-dial-in-espresso" },
  { key: "v60", label: "V60 / pour over", guide: "/v60" },
  { key: "aeropress", label: "AeroPress", guide: "/aeropress" },
  { key: "french-press", label: "French press", guide: "/french-press" },
  { key: "chemex", label: "Chemex", guide: "/chemex" },
  { key: "drip", label: "Drip machine", guide: "/drip-machine" },
  { key: "moka-pot", label: "Moka pot", guide: "/moka-pot" },
  { key: "cold-brew", label: "Cold brew", guide: "/cold-brew" },
] as const;

export const FIX_TASTES = [
  { key: "sour", label: "Sour or sharp" },
  { key: "bitter", label: "Bitter or harsh" },
  { key: "weak", label: "Weak or watery" },
  { key: "heavy", label: "Too strong or heavy" },
  { key: "good", label: "Pretty good, actually" },
] as const;

export type FixMethod = (typeof FIX_METHODS)[number]["key"];
export type FixTaste = (typeof FIX_TASTES)[number]["key"];
export type Fix = { change: string; why: string };

const KEEP: Fix = {
  change: "Change nothing",
  why: "That's the goal. Brew it the same way tomorrow. Beans shift as the bag ages, so check in again when the taste does.",
};

const byGrind: Record<FixTaste, Fix> = {
  sour: {
    change: "Grind a little finer",
    why: "Sour usually means the water didn't pull enough out of the coffee. Finer grounds give it more to work with.",
  },
  bitter: {
    change: "Grind a little coarser",
    why: "Bitter and harsh usually mean the water pulled too much. Coarser grounds ease that off.",
  },
  weak: {
    change: "Use a little more coffee",
    why: "Thin with no real sourness or bitterness is a strength problem. Same water, a bit more coffee.",
  },
  heavy: {
    change: "Use a little less coffee",
    why: "Too heavy without being bitter is a strength problem. Same water, a bit less coffee.",
  },
  good: KEEP,
};

const byTime: Record<FixTaste, Fix> = {
  ...byGrind,
  sour: {
    change: "Let it steep a little longer",
    why: "Sour usually means the water didn't pull enough out of the coffee. In a brewer that steeps, time is the easiest fix.",
  },
  bitter: {
    change: "Steep it a little shorter",
    why: "Bitter and harsh usually mean the water sat with the coffee too long. In a brewer that steeps, time is the easiest fix.",
  },
};

export const FIXES: Record<FixMethod, Record<FixTaste, Fix>> = {
  espresso: byGrind,
  v60: byGrind,
  chemex: byGrind,
  drip: byGrind,
  aeropress: byTime,
  "french-press": byTime,
  "cold-brew": byTime,
  "moka-pot": {
    ...byGrind,
    bitter: {
      change: "Take it off the heat sooner",
      why: "Pull it the moment the flow starts to sputter. What comes out after that is mostly scorched.",
    },
    weak: {
      change: "Fill the basket level",
      why: "A half-full basket makes thin coffee. Fill it to the rim, flat, and don't press it down.",
    },
    heavy: {
      change: "Add a splash of hot water to the cup",
      why: "A moka pot is meant to brew strong, and it likes a full basket. Thin it out after, not before.",
    },
  },
};
