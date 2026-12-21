# Aria Design System: instructions for coding agents

Aria is a design system for clinical touchscreens that dispense medication. Mistakes in this UI can harm patients, so follow these rules exactly and say so when a request conflicts with them.

## Before you write UI

1. **Find components through the Storybook MCP server** (`npm run storybook`, then `http://localhost:6006/mcp`). Reuse an existing component before writing a new one. Only use props a component documents.
2. **Read the guideline that applies** in [`guidelines/`](guidelines/README.md). Each rule gives its reason.
3. **Use tokens from `src/tokens/tokens.css` (CSS) or `src/tokens/tokens.js` (JS).** Never hard-code a color, size, font or duration. Never edit those generated files; edit `tokens/**/*.json` and run `npm run tokens`.

## Non-negotiables

- Never write raw values (hex, rgb, px font sizes, radii, shadows) in component CSS or TSX. If a value you need has no token, add one in `tokens/` first.
- Semantic tokens only (`--aria-color-text-*`, `--aria-color-surface-*`, `--aria-color-border-*`, `--aria-color-status-*`). Primitive color tokens are for the token files, not components.
- Nothing tappable under 15 mm (`--aria-button-fingertip-height`). Workflow actions use the thumb tier or larger.
- Exactly one `intent="action"` button per screen.
- Status is never color alone: use `Notification` and the `info`, `caution`, `alarm` icons.
- Medication lists sit on `--aria-color-surface-panel` with no decoration.
- Show two patient identifiers and allergies whenever medications are on screen.
- Use "Daily", not "QD"; lowercase units (mg, mL); a leading zero before decimals.
- Waits follow `useBusyPhase`: indicator under 4 s, dialog after 30 s.

## Components

`Button`, `Tabs`, `Choice` (checkbox, radio), `DataField`, `Notification`, `ActivityIndicator`, `BusyDialog`, `MedList`, `AppShell`, `PatientSummary`, `Icon`. A full reference screen is in `src/screens/SelectMedsToRemove.tsx`; copy its structure for new dispensing screens.

## Check your work

```sh
npm run typecheck
npm run lint              # fails on hard-coded colors, type sizes, radii or shadows
npm run check:contrast
npm run build-storybook   # the a11y addon fails stories with violations
```
