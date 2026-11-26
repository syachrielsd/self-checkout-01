// The Self-Checkout Is Judging You — make.fun entry.
// Writes one funny line, in the voice of a judgmental self-checkout
// machine, to /output/entry.txt. Stdlib only, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Energy drink, frozen pizza, one banana. That banana is carrying your whole diet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
