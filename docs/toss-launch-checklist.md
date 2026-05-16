# Toss Launch Checklist

Status date: 2026-05-16 KST

This repo is being prepared as an Apps in Toss WebView miniapp.

## Done Locally

- App repository created from `Lua_template`.
- Money Dust MVP route is active at `/`.
- React Router local development works on port `5174`.
- `@apps-in-toss/web-framework@2.5.1` is installed.
- `granite.config.ts` exists for Apps in Toss WebView bundling.
- React Router SSR is disabled because Apps in Toss WebView supports CSR or SSG output.
- Server loader routes are excluded from the active MVP route map for SPA compatibility.
- `npm run toss:build` generated `money-dust.ait` locally during verification. The artifact is intentionally ignored by git.
- Local verification scripts are available:
  - `npm run typecheck`
  - `npm run build`
  - `npm run toss:build`

## Console Work Required

- Create the GitHub repository `sooin123456/Lua_money_dust`.
- Push this local repo to that remote.
- Join or create an Apps in Toss console workspace.
- Register an app with the final immutable `appName`.
- Confirm the app type is `general` unless the product is reclassified as a game.
- Add the final app name, subtitle, detail copy, age rating, customer support info, category, logo, and thumbnail in the console.
- Finalize the app icon URL or console asset. `granite.config.ts` currently leaves `brand.icon` blank.
- If the console app name differs from `money-dust`, update `granite.config.ts` before building the `.ait` bundle.

## Build and Test Path

1. Install Node/npm in the normal developer environment.
2. Run `npm install`.
3. Run `npm run verify`.
4. Run `npm run toss:build`.
5. Upload the generated `.ait` bundle in Apps in Toss console, or use `npm run toss:deploy -- --api-key <API_KEY>` after adding a console API key.
6. Test with the QR code or `intoss-private://money-dust` test scheme from the Toss app.
7. Complete at least one Toss app test run so review submission becomes available.
8. Request review.
9. After approval, press `Launch` in the console.

## Product Gaps Before Review

- Replace mock open-banking data with the approved Toss or partner integration path.
- Do not claim automatic cancellation until a compliant external flow exists. The MVP should remain an assisted checklist unless an approved cancellation API is added.
- Confirm Toss Design System requirements. Official docs say non-game miniapps require TDS, but the TDS Mobile package may require Toss package registry access and React 18 compatibility.
- Add Sentry or another production error-monitoring path before launch.
- Confirm CORS allowlist for:
  - `https://money-dust.apps.tossmini.com`
  - `https://money-dust.private-apps.tossmini.com`
- Keep the `.ait` bundle under 100MB uncompressed.

## Official References

- Apps in Toss WebView guide: https://developers-apps-in-toss.toss.im/tutorials/webview.html
- Miniapp launch guide: https://developers-apps-in-toss.toss.im/development/deploy.html
- Non-game launch checklist: https://developers-apps-in-toss.toss.im/checklist/app-nongame.html
