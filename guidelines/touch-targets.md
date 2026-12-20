# Touch targets

Aria runs on a wall- or cart-mounted touchscreen used by clinicians who may be gloved, hurried, or reaching across a drawer. Sizes are specified in millimeters, not pixels, because the hand doesn't scale with the display.

| Tier | Height | Widths (S / M / L) | Type | Use for |
|---|---|---|---|---|
| Fingertip | 15 mm | 15 / 45 / 60 mm | 14 pt on 16 | Secondary and navigation: Home, Log Out, sort, patient navigation, OK in dialogs |
| Thumb | 25 mm | 25 / 50 / 75 mm | 18 pt on 20 | The default for workflow actions |
| Palm | 45 mm | 45 / 90 / 135 mm | 18 pt on 20 | Primary actions used gloved or at arm's length; confirmations at the drawer |

## Rules

- **Pick the tier by reach and the cost of a miss, not by available space.** A mis-tap on Remove costs more than a mis-tap on sort.
  - Do: `<Button tier="thumb" intent="action" label="Remove Selections" />`
  - Don't: shrink a workflow action to fingertip to fit a row.
- **Never go below 15 mm for anything tappable**, including list rows, checkboxes and tabs. The visible mark can be smaller; the hit area can't.
- **Keep 2 mm between adjacent buttons** (`--aria-space-gap`). Less invites the wrong press.
- **Label left, icon right.** The icon confirms the label; it never replaces it. Icon-only buttons are limited to universally understood icons and still get an accessible label.
- **Custom widths are allowed; custom heights are not.** Heights carry the tier.
