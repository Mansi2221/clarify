# Contributing

Clarify is a single Next.js 16 app. Everything you need to work on it is in this repo — no backend to run separately.

## Setup

```bash
cp .env.example .env.local
# Fill in OPENROUTER_API_KEY
npm install
npm run dev
```

Open `http://localhost:3000`. The chat UI calls `/api/clarify`, which proxies to the configured model via the Vercel AI SDK.

## Environment

- `OPENROUTER_API_KEY` — required. Get one at openrouter.ai; the default model is free.
- `CLARIFY_MODEL` — optional. Any OpenRouter model slug (e.g. `anthropic/claude-sonnet-4.5`). Defaults to the free model configured in the route.

## Where things live

- `app/page.tsx` — the chat UI (single-page client component)
- `app/api/clarify/route.ts` — the streaming endpoint that holds the system prompt and talks to the model
- `lib/prompts.ts` — the system prompt and clarifying-question rules. **This is where the agent's behavior actually lives.** If you want to change what artifacts it produces or how it asks for missing info, edit here.
- `components/ui/` — shadcn primitives
- `lib/utils.ts` — `cn()` and small helpers

## The prompt is the product

Clarify's whole point is refusing to invent details. The assistant must ask clarifying questions before producing artifacts whenever scope, users, success metrics, integrations, or constraints are ambiguous. Changes to `lib/prompts.ts` that weaken this — for example, letting the model fill in reasonable defaults — defeat the premise.

If you want to add a new artifact type (e.g. use-case diagrams, data dictionary), add it as a clearly-labeled block in the system prompt with its own schema. Don't bolt it into the existing RTM / test case flow.

## Pull requests

- One change per PR. UI tweaks and prompt changes should be separate PRs.
- For prompt changes, include an example brief in the PR description and show the before/after output.
- Run `npm run lint` and `npm run build` before pushing.
- TypeScript strict mode is on; `any` needs a justification in a comment.

## Reporting bugs

File an issue with: the brief you entered, what you expected, what you got. If the model refused when it should have answered (or vice versa), include a hunch about whether this is a prompt problem or a model-capability problem — it helps triage.
