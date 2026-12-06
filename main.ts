import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift tracks the real x402 agent-payment economy on-chain, and corrects its numbers in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
