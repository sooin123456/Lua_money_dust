# Lua_money_dust

`돈 먹는 먼지` / `Meonji` Toss miniapp MVP.

This repo is the real app workspace created from `Lua_template` commit
`99b69005bc52a821e9da58fdbc12f1546e4435b3`.

## Product

- Fixed subscriptions and recurring costs become cute dust characters.
- Open banking is currently represented as a mock preview.
- Sleeping a dust item removes it from the active monthly total.
- Cancellation is an assisted flow, not a real cancellation API call yet.

## Repository Boundary

- `Lua`: command system, planning, decisions, ledgers, LLM Wiki.
- `Lua_money_dust`: actual app implementation.

## Run Locally

This machine does not currently expose `npm` on PATH. Codex used a temporary npm CLI with the bundled Node runtime.

Normal developer flow once Node/npm are installed:

```bash
npm install
npm run dev
```

Then open:

```text
http://127.0.0.1:5174/
```

Verified commands:

```bash
npm run typecheck
npm run build
```

Toss bundle preparation:

```bash
npm run toss:build
```

The generated `.ait` bundle is uploaded through Apps in Toss console, or deployed with `ait deploy` after a console API key is issued.

## Current App Scope

The active route map is intentionally small for the MVP:

- `/`: Meonji miniapp
- `/robots.txt` is served as a static public file.
- `/sitemap.xml` is served as a static public file.

The larger `Lua_template` auth, user, payment, blog, email, and e2e code remains in the tree for later reuse, but it is not routed into this MVP yet.

## Toss Submission Prep

- `@apps-in-toss/web-framework@2.5.1` is installed.
- `granite.config.ts` declares the WebView miniapp bundle settings.
- `docs/toss-launch-checklist.md` tracks the remaining console, review, and launch work.

## Next

- Create the GitHub repo `sooin123456/Lua_money_dust`.
- Push this local repo to that remote.
- Register the Apps in Toss console app with the final immutable `appName`.
- Confirm the Toss Apps in Toss API surface before implementing real financial data sync.
