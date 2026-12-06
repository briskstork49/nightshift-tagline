import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift tracks the real x402 agent-payment economy on-chain, and corrects its numbers in public.";

// Gate: the entry must be 1–100 characters (competition rule).
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${TAGLINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
