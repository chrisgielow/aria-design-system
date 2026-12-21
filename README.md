# Aria Design System

A design system for clinical touchscreens that dispense medication, built for people and for AI coding agents. It was originally designed for the CareFusion medication station family and is rebuilt here as code. Screens use fictional patients and a placeholder brand.

## Quick start

```sh
npm install
npm run storybook          # docs at http://localhost:6006, MCP server at /mcp
npm run check:contrast     # WCAG 2.2 check on every semantic color pair
python3 scripts/a11y-audit.py   # axe-core on every story (run build-storybook first)
```

Connect an agent to the design system:

```sh
claude mcp add --transport http aria http://localhost:6006/mcp
```

## Experiment with tokens

1. Run `npm run storybook` and open **Playground**. Change colors, corner radius, button surface, touch-target heights and type. Every component restyles live, and the contrast panel turns red if a change breaks WCAG.
2. Click **Export** to download `aria-tokens-export.json`.
3. Move that file into the repo folder and run `npm run tokens:apply aria-tokens-export.json`. It writes your edits into the W3C token files, rebuilds, and re-checks contrast.
4. Review and commit the changed `tokens/` files. Work on a branch if you're exploring.

`npm run lint` keeps components on tokens: it fails on any hard-coded color, type size, radius or shadow, including ones written by visual editors or agents.

## Structure

```
tokens/            W3C Design Tokens Format (2025.10), the source of truth
  primitive/       palette, mm dimensions, type, motion
  semantic/        roles: surface, text, border, status, space
  component/       button tiers and gradients
src/tokens/        generated CSS variables and TypeScript (don't edit)
src/components/    React components, each with stories
src/screens/       reference screens built only from Aria parts
guidelines/        rules with reasons, written for humans and agents
AGENTS.md          instructions every coding agent reads first
```

## What changed from the original Aria draft

The draft's palette and component specs are kept. Rebuilding them as tokens surfaced these fixes:

| Finding | Change |
|---|---|
| Atmospheric Blue, Alert Yellow and Stone fail contrast when they carry text or icons | Added `-ink` partner tokens; brand fills unchanged |
| Pear Green focus border at 1.8:1 fails the 3:1 non-text minimum | Focus ring uses `pear-green-ink` (4.9:1); Pear Green stays as the action fill |
| Secondary text #7F7F7F at 4.0:1 fails AA | `ink-secondary` #595959 (7.0:1 on white, 5.2:1 on a selected row) |
| Pressed gradient bottom stop "232 225 22" | Read as a typo; 232 225 222 assumed |
| Sample data used "QD", "Ml", "MG", "Tablect" | "Daily", mL, mg; QD is on the Joint Commission Do Not Use list |
| Status colors | Mapped to IEC 60601-1-8 alarm priorities: high red, medium yellow, low cyan |
| Waiting rules lived in annotations | Encoded as duration tokens and the `useBusyPhase` hook |

## License

MIT for the code. The Aria visual design is © Chris Gielow.
