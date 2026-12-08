# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/imusic-487/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/imusic-487/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula you paste to an AI coding agent to ship a clean,
zero-bug TypeScript app in a single pass. Built for the
[One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
competition on [make.fun](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

## Run

```sh
node main.ts
```

This writes the prompt formula to `/output/entry.txt` (910 characters).
Requires Node 22.18+ — no dependencies, only Node built-ins.

## The formula

Fill in the placeholders for your project, then paste the whole text to your
AI coding agent:

- `[APP]` — what you are building
- `[STACK]` — framework, libraries, runtime
- `[FEATURES]` — the feature list to deliver

It sets the agent's role (senior TypeScript engineer), names the
non-negotiable engineering constraints (strict mode, no escape hatches like
`any` / `as` / `@ts-ignore` / `!`, explicit error handling, tests first, and a
green build + lint + test gate), gives a self-verification loop with the proof
it must show before calling the app shipped, and offers `[MINIMAL]` and
`[STRICT]` variants so the same formula adapts across projects.

## License

MIT — see [LICENSE](LICENSE).
