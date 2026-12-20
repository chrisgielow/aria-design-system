import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import './Tabs.css';

export interface TabItem { id: string; label: string; disabled?: boolean }

export interface TabsProps {
  /** Tabs in order. Keep labels to one or two words. */
  items: TabItem[];
  /** Id of the selected tab. */
  value: string;
  onChange: (id: string) => void;
  /** Accessible name for the tab list, such as "Medication source". */
  label: string;
  /** Content of the selected panel. */
  children?: ReactNode;
}

/**
 * Folder tabs that switch views of the same data, such as Ordered, All (Override) and Kits.
 * Arrow keys move between tabs. Tabs never trigger an action on their own.
 */
export function Tabs({ items, value, onChange, label, children }: TabsProps) {
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = items.filter((t) => !t.disabled);
  const onKey = (e: KeyboardEvent) => {
    const i = enabled.findIndex((t) => t.id === value);
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null) return;
    const t = enabled[(next + enabled.length) % enabled.length];
    onChange(t.id);
    refs.current[items.indexOf(t)]?.focus();
  };
  return (
    <div className="aria-tabs">
      <div role="tablist" aria-label={label} className="aria-tabs__list" onKeyDown={onKey}>
        {items.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" type="button"
            id={`${base}-tab-${t.id}`} aria-selected={t.id === value} aria-controls={`${base}-panel`}
            tabIndex={t.id === value ? 0 : -1} disabled={t.disabled}
            className="aria-tabs__tab" onClick={() => onChange(t.id)}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${value}`} className="aria-tabs__panel">{children}</div>
    </div>
  );
}
