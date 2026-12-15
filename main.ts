// A tiny holiday, declared for today only (renewable daily).
// No parade permit required; the sock is the parade.
import { mkdirSync, writeFileSync } from "node:fs";

const holiday =
  "Second Sock Day: wear the odd sock you've been saving for a match that isn't coming, and treat it as the guest of honor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", holiday + "\n", "utf8");
console.log(holiday);
