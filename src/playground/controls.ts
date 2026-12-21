/** Every token the playground can edit, where it lives, and how to write it back. */
export type ControlKind = 'color' | 'px' | 'font' | 'buttonStyle';

export interface Control {
  id: string;
  label: string;
  group: string;
  kind: ControlKind;
  /** CSS custom property the control overrides on :root. */
  cssVar: string;
  /** Token file and path that `npm run tokens:apply` updates. */
  file: string;
  path: string[];
  min?: number;
  max?: number;
  hint?: string;
}

const c = (id: string, label: string, group: string, hint?: string): Control => ({
  id, label, group, kind: 'color', cssVar: `--aria-color-${id}`, file: 'tokens/primitive/color.json', path: ['color', id], hint,
});

export const controls: Control[] = [
  c('sea-salt', 'Sea Salt', 'Brand', 'Control surface'),
  c('sandalwood-muted', 'Sandalwood (header)', 'Brand'),
  c('sandalwood-deep', 'Sandalwood deep', 'Brand', 'Header gradient bottom'),
  c('pear-green', 'Pear Green', 'Brand', 'Action, pressed'),
  c('pear-green-tint', 'Pear Green tint', 'Brand', 'Action fill'),
  c('pear-green-ui', 'Pear Green line', 'Brand', 'Action inner border'),
  c('pear-green-ink', 'Pear Green ink', 'Brand', 'Focus ring, action outline'),
  c('atmospheric-blue', 'Atmospheric Blue', 'Brand', 'Multi-select, info'),
  c('atmospheric-blue-ink', 'Atmospheric Blue ink', 'Brand', 'Required, info glyph'),
  c('atmospheric-blue-deep', 'Atmospheric Blue deep', 'Brand', 'Text on blue'),
  c('stone-ink', 'Stone ink', 'Neutrals', 'Dialog header'),
  c('stone-line', 'Stone line', 'Neutrals', 'Control borders'),
  c('sand', 'Sand', 'Neutrals', 'Dividers'),
  c('canvas', 'Canvas', 'Neutrals', 'Screen background'),
  c('white-light', 'White Light', 'Neutrals', 'Panels, medication lists'),
  c('row-selected', 'Selected row', 'Neutrals'),
  c('ink', 'Ink', 'Text', 'Primary text'),
  c('label-brown', 'Label brown', 'Text', 'Button and field labels'),
  c('ink-secondary', 'Secondary', 'Text'),
  c('disabled', 'Disabled', 'Text'),
  c('alert-yellow', 'Alert Yellow', 'Status', 'Caution'),
  c('alert-yellow-ink', 'Alert Yellow ink', 'Status'),
  c('warning-red', 'Warning Red', 'Status', 'Alarm'),

  { id: 'radius', label: 'Corner radius', group: 'Shape', kind: 'px', cssVar: '--aria-radius-control', file: 'tokens/semantic/space.json', path: ['radius', 'control'], min: 0, max: 24 },
  { id: 'border', label: 'Border width', group: 'Shape', kind: 'px', cssVar: '--aria-border-width-control', file: 'tokens/semantic/space.json', path: ['border-width', 'control'], min: 1, max: 6 },
  { id: 'focus', label: 'Focus ring width', group: 'Shape', kind: 'px', cssVar: '--aria-border-width-focus', file: 'tokens/semantic/space.json', path: ['border-width', 'focus'], min: 2, max: 8, hint: 'WCAG 2.2 asks for at least 2 px' },
  { id: 'inline', label: 'Horizontal padding', group: 'Shape', kind: 'px', cssVar: '--aria-space-inline', file: 'tokens/semantic/space.json', path: ['space', 'inline'], min: 4, max: 32 },

  { id: 'button-style', label: 'Button surface', group: 'Buttons', kind: 'buttonStyle', cssVar: '--aria-button-gradient-normal', file: 'tokens/component/button.json', path: ['button', 'gradient', 'normal'] },
  { id: 'fingertip-h', label: 'Fingertip height', group: 'Buttons', kind: 'px', cssVar: '--aria-button-fingertip-height', file: 'tokens/component/button.json', path: ['button', 'fingertip', 'height'], min: 44, max: 80, hint: 'Spec: 15 mm ≈ 57 px' },
  { id: 'thumb-h', label: 'Thumb height', group: 'Buttons', kind: 'px', cssVar: '--aria-button-thumb-height', file: 'tokens/component/button.json', path: ['button', 'thumb', 'height'], min: 70, max: 130, hint: 'Spec: 25 mm ≈ 94 px' },
  { id: 'palm-h', label: 'Palm height', group: 'Buttons', kind: 'px', cssVar: '--aria-button-palm-height', file: 'tokens/component/button.json', path: ['button', 'palm', 'height'], min: 120, max: 220, hint: 'Spec: 45 mm ≈ 170 px' },

  { id: 'family', label: 'Typeface', group: 'Type', kind: 'font', cssVar: '--aria-font-family-base', file: 'tokens/primitive/typography.json', path: ['font', 'family', 'base'] },
  { id: 'fs-fingertip', label: 'Fingertip text', group: 'Type', kind: 'px', cssVar: '--aria-font-size-fingertip', file: 'tokens/primitive/typography.json', path: ['font', 'size', 'fingertip'], min: 12, max: 22 },
  { id: 'fs-thumb', label: 'Thumb and palm text', group: 'Type', kind: 'px', cssVar: '--aria-font-size-thumb', file: 'tokens/primitive/typography.json', path: ['font', 'size', 'thumb'], min: 14, max: 28 },
  { id: 'fs-body', label: 'Body text', group: 'Type', kind: 'px', cssVar: '--aria-font-size-body', file: 'tokens/primitive/typography.json', path: ['font', 'size', 'body'], min: 13, max: 22 },
  { id: 'fs-med', label: 'Medication name', group: 'Type', kind: 'px', cssVar: '--aria-font-size-med-name', file: 'tokens/primitive/typography.json', path: ['font', 'size', 'med-name'], min: 16, max: 32 },
];

export const fonts: Record<string, string[]> = {
  'Verdana (Aria)': ['Verdana', 'Geneva', 'DejaVu Sans', 'sans-serif'],
  Tahoma: ['Tahoma', 'Verdana', 'sans-serif'],
  'Trebuchet MS': ['Trebuchet MS', 'sans-serif'],
  Arial: ['Arial', 'Helvetica', 'sans-serif'],
  'System UI': ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
};

/** Button surface treatments. Values are CSS for preview and DTCG gradient stops for export. */
export const buttonStyles: Record<string, { css: [string, string]; stops: [unknown, unknown] }> = {
  'Gradient (Aria)': {
    css: ['linear-gradient(180deg, var(--aria-color-white-light) 0%, var(--aria-color-sea-salt) 100%)', ''],
    stops: [[{ color: '#FFFFFF', position: 0 }, { color: '{color.sea-salt}', position: 1 }], null],
  },
  Flat: {
    css: ['linear-gradient(var(--aria-color-sea-salt), var(--aria-color-sea-salt))', 'linear-gradient(var(--aria-color-sand), var(--aria-color-sand))'],
    stops: [[{ color: '{color.sea-salt}', position: 0 }, { color: '{color.sea-salt}', position: 1 }], [{ color: '{color.sand}', position: 0 }, { color: '{color.sand}', position: 1 }]],
  },
  Outline: {
    css: ['linear-gradient(var(--aria-color-white-light), var(--aria-color-white-light))', 'linear-gradient(var(--aria-color-sea-salt), var(--aria-color-sea-salt))'],
    stops: [[{ color: '{color.white-light}', position: 0 }, { color: '{color.white-light}', position: 1 }], [{ color: '{color.sea-salt}', position: 0 }, { color: '{color.sea-salt}', position: 1 }]],
  },
};

/** Pairs checked live. Mirrors scripts/check-contrast.js. */
export const contrastPairs: [string, string, string, number][] = [
  ['Primary text on panel', '--aria-color-text-primary', '--aria-color-surface-panel', 4.5],
  ['Secondary text on panel', '--aria-color-text-secondary', '--aria-color-surface-panel', 4.5],
  ['Secondary text on selected row', '--aria-color-text-secondary', '--aria-color-surface-row-selected', 4.5],
  ['Label on button', '--aria-color-text-label', '--aria-color-surface-control', 4.5],
  ['Label on action button', '--aria-color-text-label', '--aria-color-surface-action', 4.5],
  ['Text on multi-select', '--aria-color-text-on-multi-select', '--aria-color-surface-multi-select', 4.5],
  ['Header text', '--aria-color-text-on-header', '--aria-color-surface-header', 4.5],
  ['Dialog header text', '--aria-color-text-on-header', '--aria-color-surface-dialog-header', 4.5],
  ['Alarm header text', '--aria-color-status-alarm-ink', '--aria-color-status-alarm', 4.5],
  ['Focus ring on canvas', '--aria-color-border-focus', '--aria-color-surface-canvas', 3],
  ['Control border on panel', '--aria-color-border-control', '--aria-color-surface-panel', 3],
  ['Required border on panel', '--aria-color-border-required', '--aria-color-surface-panel', 3],
  ['Info glyph on info fill', '--aria-color-status-info-ink', '--aria-color-status-info', 3],
  ['Caution glyph on caution fill', '--aria-color-status-caution-ink', '--aria-color-status-caution', 3],
  ['Alarm icon on panel', '--aria-color-status-alarm', '--aria-color-surface-panel', 3],
];
