import type { JSX, SVGProps } from 'react';

/** Names of the icons in the Aria set. */
export type IconName =
  | 'person' | 'people' | 'home' | 'chevron-right' | 'chevron-up' | 'chevron-down'
  | 'medication' | 'search' | 'check' | 'info' | 'caution' | 'alarm';

const paths: Record<IconName, JSX.Element> = {
  person: <><circle cx="12" cy="7.5" r="4" /><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z" /></>,
  people: <><circle cx="15.5" cy="7" r="3.5" /><path d="M9.5 20c0-3.9 2.7-6.5 6-6.5s6 2.6 6 6.5z" /><circle cx="8" cy="8.5" r="3" /><path d="M2 20.5c0-3.4 2.4-5.8 6-5.8 1 0 1.9.2 2.6.5-1.3 1.3-2 3.1-2 5.3z" /></>,
  home: <path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z" />,
  'chevron-right': <path d="m9 4-1.6 1.6L13.8 12l-6.4 6.4L9 20l8-8z" />,
  'chevron-up': <path d="m4 15 1.6 1.6L12 10.2l6.4 6.4L20 15l-8-8z" />,
  'chevron-down': <path d="m4 9 1.6-1.6L12 13.8l6.4-6.4L20 9l-8 8z" />,
  medication: <><rect x="7" y="2" width="10" height="4" rx="1" /><path d="M6 7h12v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /></>,
  search: <path d="M10 3a7 7 0 0 1 5.6 11.2l5.6 5.6-1.4 1.4-5.6-5.6A7 7 0 1 1 10 3m0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10" />,
  check: <path d="m9 16.2-4.2-4.2-1.4 1.4L9 19 21 7l-1.4-1.4z" />,
  info: <><circle cx="12" cy="12" r="11" fill="var(--aria-color-status-info)" /><path d="M11 10h2v8h-2zM11 6h2v2h-2z" fill="var(--aria-color-status-info-ink)" /></>,
  caution: <><path d="M12 22 1 3h22z" fill="var(--aria-color-status-caution)" /><path d="M11 7h2v7h-2zM11 16h2v2h-2z" fill="var(--aria-color-status-caution-ink)" /></>,
  alarm: <><path d="M12 22 1 3h22z" fill="var(--aria-color-status-alarm)" /><path d="M11 7h2v7h-2zM11 16h2v2h-2z" fill="var(--aria-color-status-alarm-ink)" /></>,
};

export interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  /** Size in px. Defaults to 1em. */
  size?: number | string;
  /** Accessible name. Leave empty when the icon sits next to a text label. */
  label?: string;
}

/**
 * Aria icon. Status icons (info, caution, alarm) carry their own fixed colors and shapes
 * so priority is never conveyed by color alone: circle = information, triangle = caution or alarm.
 */
export function Icon({ name, size = '1em', label, ...rest }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false" {...rest}>
      {paths[name]}
    </svg>
  );
}
