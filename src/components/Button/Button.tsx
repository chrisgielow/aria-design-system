import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import './Button.css';

/**
 * Touch tier, named for the part of the hand it is sized for.
 * - `fingertip` (15 mm tall): dense, secondary controls such as sort, filters and Home.
 * - `thumb` (25 mm tall): the default for actions in a workflow.
 * - `palm` (45 mm tall): primary actions used with gloves or at arm's length.
 */
export type ButtonTier = 'fingertip' | 'thumb' | 'palm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visible label. Required even for icon-only buttons, where it becomes the accessible name. */
  label: string;
  /** Touch tier. Defaults to `thumb`. */
  tier?: ButtonTier;
  /** Width within the tier: `s` is square, `m` is 3x (fingertip) or 2x (thumb, palm), `l` is 4x or 3x. `auto` fits the label. */
  size?: 's' | 'm' | 'l' | 'auto';
  /** Icon aligned right, per the Aria spec. */
  icon?: IconName;
  /** Hide the label visually and show only the icon. Use only for universally understood icons. */
  iconOnly?: boolean;
  /**
   * `neutral` for most buttons. `action` marks the one default action on a screen
   * (Pear Green); never more than one per screen.
   */
  intent?: 'neutral' | 'action';
  /** Draws the blue required outline when the step cannot be skipped. */
  required?: boolean;
  /** Multi-select highlight (Atmospheric Blue). Sets `aria-pressed`. */
  selected?: boolean;
  /** Alternate style: flat, for buttons inside panels or toolbars. */
  alternate?: boolean;
  children?: ReactNode;
}

/**
 * The Aria button. Label aligned left, icon aligned right, 2 mm radius, 2 mm gap between buttons.
 * Pressed state is a top inset gradient so it reads as physically pushed.
 */
export function Button({
  label, tier = 'thumb', size = 'auto', icon, iconOnly = false, intent = 'neutral',
  required = false, selected, alternate = false, className = '', ...rest
}: ButtonProps) {
  const classes = [
    'aria-button', `aria-button--${tier}`, `aria-button--size-${size}`,
    intent === 'action' && 'aria-button--action',
    required && 'aria-button--required',
    selected && 'aria-button--selected',
    alternate && 'aria-button--alternate',
    iconOnly && 'aria-button--icon-only',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type="button" className={classes} aria-pressed={selected === undefined ? undefined : selected}
      {...rest}>
      <span className={iconOnly ? 'aria-visually-hidden' : 'aria-button__label'}>{label}</span>
      {/* Buttons can't take aria-required, so the requirement is part of the accessible name. */}
      {required && <span className="aria-visually-hidden"> (required)</span>}
      {icon && <Icon name={icon} className="aria-button__icon" />}
    </button>
  );
}
