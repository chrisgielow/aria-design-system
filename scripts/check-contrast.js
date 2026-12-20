// Checks every semantic text/background and non-text pair Aria relies on against WCAG 2.2.
import * as t from '../src/tokens/tokens.js';

const hex = (v) => v.toLowerCase();
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(hex(a)), lum(hex(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const pairs = [
  // [name, foreground, background, minimum]
  ['Primary text on panel', t.colorTextPrimary, t.colorSurfacePanel, 4.5],
  ['Secondary text on panel', t.colorTextSecondary, t.colorSurfacePanel, 4.5],
  ['Secondary text on selected row', t.colorTextSecondary, t.colorSurfaceRowSelected, 4.5],
  ['Label on control', t.colorTextLabel, t.colorSurfaceControl, 4.5],
  ['Label on action fill', t.colorTextLabel, t.colorSurfaceAction, 4.5],
  ['Text on multi-select', t.colorTextOnMultiSelect, t.colorSurfaceMultiSelect, 4.5],
  ['Header text', t.colorTextOnHeader, t.colorSurfaceHeader, 4.5],
  ['Dialog header text', t.colorTextOnHeader, t.colorSurfaceDialogHeader, 4.5],
  ['Alarm header text', t.colorStatusAlarmInk, t.colorStatusAlarm, 4.5],
  ['Info text on panel', t.colorTextInfo, t.colorSurfacePanel, 4.5],
  ['Focus ring on canvas', t.colorBorderFocus, t.colorSurfaceCanvas, 3],
  ['Control border on panel', t.colorBorderControl, t.colorSurfacePanel, 3],
  ['Required border on panel', t.colorBorderRequired, t.colorSurfacePanel, 3],
  ['Info glyph on info fill', t.colorStatusInfoInk, t.colorStatusInfo, 3],
  ['Caution glyph on caution fill', t.colorStatusCautionInk, t.colorStatusCaution, 3],
  ['Alarm icon on panel', t.colorStatusAlarm, t.colorSurfacePanel, 3],
];

let failed = 0;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)}:1 (min ${min})  ${name}`);
}
process.exit(failed ? 1 : 0);
