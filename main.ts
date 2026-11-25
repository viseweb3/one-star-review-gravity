// One-Star Review of Something Essential
// Writes one deadpan one-star review (130 chars, <=160) to /output/entry.txt.
// Deterministic: no randomness, no network, no environment secrets.
// The essential: gravity. The grievance: it dropped my phone face-down
// on concrete after years of flawless service. The turn: the complaint
// is filed like a customer-service ticket — no warning, no refund, no
// appeals process — against a force of nature that offers none of those.
// Deadpan throughout: no exclamation marks, no winking, one joke only.
// Revision: "Worked perfectly for years" replaces "Reliable for years" —
// the classic review opening, so the betrayal in the next clause lands
// harder, and the sentence now reads like a real one-star review.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const ENTRY =
  "★☆☆☆☆ Gravity. Worked perfectly for years, then dropped my phone face-down on concrete. No warning, no refund, no appeals process.";

function main(): void {
  // Every output readable by every user (mode 0644), folders 0755.
  process.umask(0o022);
  mkdirSync("/output", { recursive: true, mode: 0o755 });
  writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync("/output/entry.txt", 0o644);
  console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
}

main();
