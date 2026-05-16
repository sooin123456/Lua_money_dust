# Lua_money_dust

`돈 먹는 먼지` Toss miniapp MVP.

This repo is the real app workspace created from `Lua_template` commit
`99b69005bc52a821e9da58fdbc12f1546e4435b3`.

## Product

- Fixed subscriptions and recurring costs become cute dust characters.
- Open banking is currently represented as a mock preview.
- Sleeping a dust item removes it from the active monthly total.
- Cancellation is an assisted flow, not a real cancellation API call yet.

## Repository Boundary

- `Lua`: command system, planning, decisions, ledgers.
- `Lua_money_dust`: actual app implementation.

## Next

- Create the GitHub repo `sooin123456/Lua_money_dust`.
- Point this local repo at that remote and push.
- Confirm the Toss Apps in Toss API surface before implementing real financial data sync.
