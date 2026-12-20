import { useId, type InputHTMLAttributes } from 'react';
import './Choice.css';

export interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Visible label. The whole row, label included, is the touch target. */
  label: string;
  /** `checkbox` for independent options, `radio` for one of a set (give radios the same `name`). */
  type?: 'checkbox' | 'radio';
}

/**
 * Checkbox or radio button. The touch target is at least fingertip height (15 mm) even though the mark is small.
 */
export function Choice({ label, type = 'checkbox', id, className = '', ...rest }: ChoiceProps) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <label htmlFor={inputId} className={`aria-choice aria-choice--${type} ${className}`}>
      <input id={inputId} type={type} className="aria-choice__input" {...rest} />
      <span className="aria-choice__mark" aria-hidden="true" />
      <span>{label}</span>
    </label>
  );
}
