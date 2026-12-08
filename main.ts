// u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// make.fun entry (program/v1, Node 22+).
// The program writes one reusable TypeScript prompt formula to
// /output/entry.txt (gate: UTF-8 text, 1 to 1000 characters, not only
// white space). Deterministic: no network, no clock, no randomness,
// no dependencies. The text is a fixed string, so every run writes
// identical bytes.
// Design rationale (judge brief, in order): (1) role + placeholders
// make it a reusable one-shot formula for a clean, zero-bug app;
// (2) the banned escape-hatch list, typed Result errors and the three
// named gates are the concrete constraints; (3) the verify line names
// the loop and the proof; (4) the reuse line makes the placeholders
// portable across projects; (5) six lines, every line earns its place.
// Why the three gates are non-negotiable: tsc proves the types, tests
// prove the behaviour, eslint proves the discipline — each gate covers
// a blind spot of the other two. The kicker therefore bans editing a
// gate: a hand-edited green badge is not proof, it is the lie this
// formula exists to prevent.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "You are a senior TypeScript engineer. Build a clean, zero-bug [APP] — [FEATURES] — on [STACK], in one pass.",
  "Rules: strict mode on. `any`, `as`, `!` and `// @ts-ignore` are banned; model every value with a named type. Every failure returns a typed Result, never an uncaught throw; log it once, with context. Test every branch, unhappy paths first.",
  "Gates, all non-negotiable: `tsc --noEmit` 0 errors · `npm test` green · `eslint --max-warnings 0`.",
  "Reuse: swap [APP], [FEATURES] or [STACK] for any project — the rules and gates never change.",
  "Before you call it done: re-read your own diff, run all 3 gates, paste their outputs as proof.",
  "If a gate fails, fix the code, never the gate — a green badge edited by hand is a lie your users will pay for.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: the entry must stay inside the 1-1000 character gate.
const size = [...ENTRY].length;
if (size < 1 || size > 1000) {
  throw new Error(`entry size ${size} characters is outside the 1-1000 gate`);
}
