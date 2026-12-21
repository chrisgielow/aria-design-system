import { useEffect, useMemo, useState } from 'react';
import { controls, fonts, buttonStyles, contrastPairs, type Control } from './controls';
import { Button } from '../components/Button/Button';
import { Notification } from '../components/Notification/Notification';
import { BusyDialog } from '../components/BusyDialog/BusyDialog';
import { DataField } from '../components/DataField/DataField';
import { Choice } from '../components/Choice/Choice';
import { SelectMedsToRemove } from '../screens/SelectMedsToRemove';
import './playground.css';

type Values = Record<string, string>;
const STORE = 'aria-playground';
const root = () => document.documentElement;
const read = (v: string) => getComputedStyle(root()).getPropertyValue(v).trim();

const toHex = (v: string) => {
  if (/^#[0-9a-f]{6}$/i.test(v)) return v.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(v)) return '#' + v.slice(1).split('').map((x) => x + x).join('').toLowerCase();
  const m = v.match(/\d+(\.\d+)?/g);
  return m ? '#' + m.slice(0, 3).map((n) => Math.round(+n).toString(16).padStart(2, '0')).join('') : '#000000';
};
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(toHex(a)), lum(toHex(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function cssFor(ctl: Control, value: string): [string, string][] {
  if (ctl.kind === 'px') return [[ctl.cssVar, `${value}px`]];
  if (ctl.kind === 'font') return [[ctl.cssVar, fonts[value].map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ')]];
  if (ctl.kind === 'buttonStyle') {
    const [normal, pressed] = buttonStyles[value].css;
    return [[ctl.cssVar, normal], ['--aria-button-gradient-pressed', pressed]];
  }
  return [[ctl.cssVar, value]];
}

/** Builds the export that `npm run tokens:apply` writes back into the token files. */
function buildExport(changed: Values) {
  const changes: { file: string; path: string[]; value: unknown }[] = [];
  for (const [id, value] of Object.entries(changed)) {
    const ctl = controls.find((x) => x.id === id)!;
    if (ctl.kind === 'color') changes.push({ file: ctl.file, path: ctl.path, value: value.toUpperCase() });
    if (ctl.kind === 'px') changes.push({ file: ctl.file, path: ctl.path, value: { value: Number(value), unit: 'px' } });
    if (ctl.kind === 'font') changes.push({ file: ctl.file, path: ctl.path, value: fonts[value] });
    if (ctl.kind === 'buttonStyle') {
      const [normal, pressed] = buttonStyles[value].stops;
      if (normal) changes.push({ file: ctl.file, path: ['button', 'gradient', 'normal'], value: normal });
      if (pressed) changes.push({ file: ctl.file, path: ['button', 'gradient', 'pressed'], value: pressed });
    }
  }
  return { format: 'aria-playground/1', created: new Date().toISOString(), changes };
}

/**
 * Live token editor. Overrides CSS variables on :root so every component restyles at once,
 * re-checks contrast on each change, and exports the edits for `npm run tokens:apply`.
 */
export function Playground() {
  const defaults = useMemo<Values>(() => {
    const d: Values = {};
    for (const ctl of controls) {
      const v = read(ctl.cssVar);
      d[ctl.id] = ctl.kind === 'color' ? toHex(v) : ctl.kind === 'px' ? String(parseFloat(v)) : ctl.kind === 'font' ? 'Verdana (Aria)' : 'Gradient (Aria)';
    }
    return d;
  }, []);
  const [values, setValues] = useState<Values>(() => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || '{}') }; } catch { return defaults; }
  });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const r = root();
    for (const ctl of controls) {
      for (const [prop, val] of cssFor(ctl, values[ctl.id])) {
        if (values[ctl.id] === defaults[ctl.id] || !val) r.style.removeProperty(prop); else r.style.setProperty(prop, val);
      }
    }
    try { localStorage.setItem(STORE, JSON.stringify(changedOnly(values, defaults))); } catch { /* storage unavailable */ }
    setTick((t) => t + 1);
  }, [values, defaults]);
  // Clean up overrides when leaving the playground so other stories render with real tokens.
  useEffect(() => () => { for (const ctl of controls) for (const [p] of cssFor(ctl, defaults[ctl.id])) root().style.removeProperty(p); root().style.removeProperty('--aria-button-gradient-pressed'); }, [defaults]);

  const changed = changedOnly(values, defaults);
  const results = useMemo(() => contrastPairs.map(([name, fg, bg, min]) => ({ name, min, r: ratio(read(fg), read(bg)) })), [tick]); // eslint-disable-line react-hooks/exhaustive-deps
  const fails = results.filter((x) => x.r < x.min).length;

  const download = () => {
    const blob = new Blob([JSON.stringify(buildExport(changed), null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'aria-tokens-export.json' });
    a.click(); URL.revokeObjectURL(a.href);
  };

  const groups = [...new Set(controls.map((x) => x.group))];
  return (
    <div className="pg">
      <aside className="pg__panel" aria-label="Token controls">
        <div className="pg__bar">
          <strong>{Object.keys(changed).length} change{Object.keys(changed).length === 1 ? '' : 's'}</strong>
          <button className="pg__link" onClick={() => setValues(defaults)} disabled={!Object.keys(changed).length}>Reset</button>
          <button className="pg__export" onClick={download} disabled={!Object.keys(changed).length}>Export</button>
        </div>
        {groups.map((g) => (
          <fieldset key={g} className="pg__group">
            <legend>{g}</legend>
            {controls.filter((x) => x.group === g).map((ctl) => (
              <ControlRow key={ctl.id} ctl={ctl} value={values[ctl.id]} edited={values[ctl.id] !== defaults[ctl.id]}
                onChange={(v) => setValues((s) => ({ ...s, [ctl.id]: v }))} />
            ))}
          </fieldset>
        ))}
      </aside>

      <section className="pg__preview" aria-label="Preview">
        <div className={`pg__contrast ${fails ? 'is-fail' : ''}`}>
          <h2>{fails ? `${fails} contrast failure${fails > 1 ? 's' : ''}` : 'All contrast checks pass'}</h2>
          <ul>
            {results.map((x) => (
              <li key={x.name} className={x.r < x.min ? 'is-fail' : ''}>
                <span>{x.r < x.min ? '✕' : '✓'}</span> {x.name} <b>{x.r.toFixed(2)}:1</b> <small>min {x.min}</small>
              </li>
            ))}
          </ul>
        </div>

        <h2 className="pg__h">Buttons</h2>
        <div className="pg__row">
          <Button tier="fingertip" label="Home" icon="home" />
          <Button label="Patient Details" icon="person" />
          <Button label="Witness" icon="person" required />
          <Button label="Kits" icon="medication" selected />
          <Button label="Remove Selections" icon="chevron-right" intent="action" />
          <Button label="Disabled" disabled />
        </div>
        <div className="pg__row">
          <Button tier="palm" size="m" label="Confirm Count" icon="check" intent="action" />
          <Button tier="palm" size="s" label="Other patients" icon="people" iconOnly />
        </div>

        <h2 className="pg__h">Fields and dialogs</h2>
        <div className="pg__row pg__row--top">
          <div className="pg__stack">
            <DataField label="Dose" defaultValue="2.5" unit="mg" />
            <DataField label="Witness ID" required />
            <Choice label="Waste remainder" defaultChecked />
          </div>
          <Notification messages={[
            { id: '1', priority: 'caution', title: 'Door Open', message: 'Drawer 3 is still open. Close it fully to continue.' },
            { id: '2', priority: 'alarm', title: 'Warning: Air in Line', message: 'Infusion paused. Clear the line, then press OK.' },
            { id: '3', priority: 'info', title: 'New Policy', message: 'Overrides now need a witness.' },
          ]} />
          <BusyDialog task="Processing Data…" percent={42} timeText="About 15 seconds remain" />
        </div>

        <h2 className="pg__h">Screen</h2>
        <div className="pg__screen"><SelectMedsToRemove /></div>
      </section>
    </div>
  );
}

function changedOnly(v: Values, d: Values) {
  return Object.fromEntries(Object.entries(v).filter(([k, x]) => x !== d[k]));
}

function ControlRow({ ctl, value, edited, onChange }: { ctl: Control; value: string; edited: boolean; onChange: (v: string) => void }) {
  const id = `pg-${ctl.id}`;
  return (
    <div className={`pg__ctl ${edited ? 'is-edited' : ''}`}>
      <label htmlFor={id}>{ctl.label}{ctl.hint && <small>{ctl.hint}</small>}</label>
      {ctl.kind === 'color' && <span className="pg__color"><input id={id} type="color" value={value} onChange={(e) => onChange(e.target.value)} /><code>{value.toUpperCase()}</code></span>}
      {ctl.kind === 'px' && <span className="pg__range"><input id={id} type="range" min={ctl.min} max={ctl.max} value={value} onChange={(e) => onChange(e.target.value)} /><code>{value}px</code></span>}
      {ctl.kind === 'font' && <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{Object.keys(fonts).map((f) => <option key={f}>{f}</option>)}</select>}
      {ctl.kind === 'buttonStyle' && <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>{Object.keys(buttonStyles).map((f) => <option key={f}>{f}</option>)}</select>}
    </div>
  );
}
