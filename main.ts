// One-Shot TypeScript Prompt Formula.
// Writes the reusable prompt formula to /output/entry.txt.
// Run with: node main.ts (Node 22.18+). Only Node built-ins, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `You are a senior TypeScript engineer. Ship a clean, zero-bug [APP] in one pass using [STACK] to deliver [FEATURES]. Rules (non-negotiable): strict mode on; type everything — no \`any\`, no \`as\` casts, no \`@ts-ignore\`/\`@ts-expect-error\`, no \`!\`; narrow \`unknown\` before use. Handle every error explicitly: Result types or try/catch at boundaries, never swallow failures, never log-and-continue. No stubs, TODOs, or placeholder code. Test first: unit tests for all logic, one happy-path and one failure-path test per feature. Verify before you call it done: run \`npm run build\`, \`npm run lint\`, \`npm test\` — all green, zero warnings; fix the cause, never suppress. Prove it: paste the passing output, test count, and files changed. If a requirement is unclear, choose the safest reading and flag it. Variants: [MINIMAL] drops tests for throwaway scripts; [STRICT] adds exhaustive switches and no floating promises.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote /output/entry.txt (${formula.length} chars).`);
