// Entry: one exact BTC USD number for next Friday, plus one sharp reason.
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BTC $48,720 next Friday: above the $48k dealer-gamma flip, hedging buys into Friday's options expiry do the lifting while spot stays thin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
