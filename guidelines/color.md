# Color

Aria's palette comes from the Simplexity "Neutral Naturals" CMF (color, material and finish) direction for the hardware: *subdued, inviting, warm, sophisticated.* Low saturation keeps the station calm in a hectic unit, so the few saturated colors (Pear Green, Alert Yellow, Warning Red) mean something when they appear.

## Use semantic tokens, not primitives

Components and screens reference `--aria-color-surface-*`, `--aria-color-text-*`, `--aria-color-border-*` and `--aria-color-status-*`. Primitives such as `--aria-color-pear-green` exist only so semantic tokens can point at them.

- Do: `color: var(--aria-color-text-secondary)`
- Don't: `color: #7F7F7F` or `color: var(--aria-color-ink-secondary)`

## Roles carried over from the hardware

| CMF color | Hardware role | UI role |
|---|---|---|
| Sea Salt | Main front surface, gloss | Control surface (button gradient) |
| Sandalwood | Secondary, matte sides | Header bar, as the muted `sandalwood-muted` |
| Atmospheric Blue | Soft-touch rubber details | Multi-select highlight, information priority |
| Pear Green | Service and utility areas | The one default action per screen, focus |
| Stone, Sand | Integration with slight contrast | Dialog headers, borders, dividers |
| Clear | Medication-containing areas, always transparent | Medication panels stay plain white: no tint, texture or decoration |
| White Light | Lights the work area | White panels draw the eye to what needs attention |

## Contrast partners

Several brand fills can't carry text or icons on their own. Each has an `-ink` partner that does. Run `npm run check:contrast` after any change.

| Fill | Problem | Partner |
|---|---|---|
| Atmospheric Blue | 1.6:1 on white | `atmospheric-blue-ink` for glyphs and outlines; `atmospheric-blue-deep` for text on the fill |
| Pear Green | Fails 3:1 as a focus ring | `pear-green-ink` for focus; `pear-green-tint` behind labels |
| Stone | White text 2.3:1 | `stone-ink` behind white text |
| Alert Yellow | 1.6:1 on white | Shape (triangle) plus `alert-yellow-ink` glyph |
| Secondary text #7F7F7F | 4.0:1, fails AA | `ink-secondary` #595959: 7.0:1 on white, 4.9:1 on a selected row |

## Never use color alone

Every status also has a shape (circle for information, triangle for caution and alarm) and words ("Warning:"). About 1 in 12 men has a color vision deficiency, and lighting in med rooms varies.
