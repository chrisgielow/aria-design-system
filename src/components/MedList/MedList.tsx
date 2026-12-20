import './MedList.css';

export interface Medication {
  id: string;
  /** Brand name, shown bold. */
  brand: string;
  /** Strength and form, such as "2.5 mg Tablet". Lowercase "mg", "mL"; leading zero before decimals. */
  strength: string;
  generic: string;
  dose: string;
  /** Route, such as PO or IV. */
  route: string;
  /** Last administration, such as "None in past 24 hours". */
  last: string;
  order: string;
  /** Frequency. Use "Daily", never "QD" (Joint Commission Do Not Use list). */
  frequency: string;
  notes?: string;
}

export interface MedListProps {
  /** Accessible name, such as "Ordered medications for Pearle, Sophia Anne". */
  label: string;
  meds: Medication[];
  /** Ids of selected medications. */
  selected: string[];
  onToggle: (id: string) => void;
}

/**
 * Multi-select list of medications. The whole row is the touch target.
 * The list sits on a clear white panel: medication areas stay free of tints, textures and decoration.
 */
export function MedList({ label, meds, selected, onToggle }: MedListProps) {
  return (
    <ul className="aria-medlist" aria-label={label}>
      {meds.map((m) => {
        const on = selected.includes(m.id);
        return (
          <li key={m.id} className={`aria-medlist__row ${on ? 'is-selected' : ''}`}>
            <label className="aria-medlist__hit">
              <input type="checkbox" className="aria-visually-hidden" checked={on} onChange={() => onToggle(m.id)}
                aria-describedby={`med-${m.id}-detail`} />
              <span className="aria-medlist__name"><strong>{m.brand}</strong> {m.strength}</span>
              <span id={`med-${m.id}-detail`} className="aria-medlist__detail">
                <span className="aria-medlist__col">
                  <span>{m.generic}</span>
                  <span>Dose: {m.dose} <span className="aria-medlist__gap">Route: {m.route}</span></span>
                  <span>Last: {m.last}</span>
                </span>
                <span className="aria-medlist__col aria-medlist__kv">
                  <span>Order:</span><span>{m.order}</span>
                  <span>Freq:</span><span>{m.frequency}</span>
                  <span>Notes:</span><span>{m.notes || '—'}</span>
                </span>
              </span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}
