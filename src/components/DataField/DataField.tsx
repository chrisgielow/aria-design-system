import { useId, type InputHTMLAttributes } from 'react';
import { Icon } from '../../icons/Icon';
import './DataField.css';

export interface DataFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Label shown to the left. Required for accessibility; set `hideLabel` for search boxes. */
  label: string;
  hideLabel?: boolean;
  /** Draws the blue required outline and sets `aria-required`. */
  required?: boolean;
  /** Format hint shown inside the field, such as MM/DD/YYYY. Never use it as the label. */
  prompt?: string;
  /** Adds a search icon. */
  search?: boolean;
  /** Units shown after the value, such as mg or mL. Always show units for doses. */
  unit?: string;
}

/** Single-line data entry with label left, as in the Aria spec. */
export function DataField({ label, hideLabel, required, prompt, search, unit, id, className = '', ...rest }: DataFieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <div className={`aria-field ${required ? 'aria-field--required' : ''} ${className}`}>
      <label htmlFor={inputId} className={hideLabel ? 'aria-visually-hidden' : 'aria-field__label'}>{label}</label>
      <span className="aria-field__box">
        <input id={inputId} className="aria-field__input" placeholder={prompt} required={required} aria-required={required || undefined} {...rest} />
        {unit && <span className="aria-field__unit">{unit}</span>}
        {search && <Icon name="search" className="aria-field__icon" />}
      </span>
    </div>
  );
}
