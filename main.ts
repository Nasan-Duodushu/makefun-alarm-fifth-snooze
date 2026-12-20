// "The Blanket Accepts" — after the fifth snooze, the clock
// stops pleading and starts drafting the wedding announcement.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

function composeText(snoozes: number, meeting: string): string {
  const ordinal = snoozes === 5 ? "Fifth" : `${snoozes}th`;
  return (
    `${ordinal} snooze. Fine. I will tell your ${meeting} meeting ` +
    `you chose the blanket — and the blanket has accepted your proposal.`
  );
}

const text = composeText(5, "9 a.m.");
if (text.length >= 140 || text.includes("\n")) {
  throw new Error(`clock's text must stay under 140 chars, got ${text.length}`);
}
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, "entry.txt"), text, "utf8");
console.log(`entry.txt written (${text.length} chars)`);
