import { useId } from 'react';
import { Icon } from '../../icons/Icon';
import { Button } from '../Button/Button';
import './Notification.css';

/**
 * Priority, mapped to IEC 60601-1-8 alarm priorities.
 * - `info`: low priority / information (Atmospheric Blue circle). Policy changes, reminders.
 * - `caution`: medium priority (Alert Yellow triangle). Needs attention soon, such as Door Open.
 * - `alarm`: high priority (Warning Red triangle). Patient-safety risk now, such as Air in Line.
 */
export type NotificationPriority = 'info' | 'caution' | 'alarm';

export interface NotificationMessage {
  id: string;
  priority: NotificationPriority;
  /** Short title that names the problem. Alarm titles start with "Warning:". */
  title: string;
  /** What happened and how to resolve it. */
  message: string;
}

export interface NotificationProps {
  /** One or more messages. With more than one, they are sorted by priority, highest first. */
  messages: NotificationMessage[];
  /** Called when the user acknowledges. Alarms are never dismissed by timeout. */
  onAcknowledge?: () => void;
}

const rank: Record<NotificationPriority, number> = { alarm: 0, caution: 1, info: 2 };

/**
 * Notification, alert and alarm dialog. Shows a count when stacked and always ends with an OK acknowledgement.
 */
export function Notification({ messages, onAcknowledge }: NotificationProps) {
  const titleId = useId();
  const sorted = [...messages].sort((a, b) => rank[a.priority] - rank[b.priority]);
  const top = sorted[0]?.priority ?? 'info';
  const heading = sorted.length > 1 ? `${sorted.length} Notifications` : top === 'alarm' ? 'Alarm' : top === 'caution' ? 'Alert' : 'Notification';
  return (
    <section role={top === 'info' ? 'dialog' : 'alertdialog'} aria-labelledby={titleId} className={`aria-notification aria-notification--${top}`}>
      <h2 id={titleId} className="aria-notification__header">{heading}</h2>
      <ul className="aria-notification__list">
        {sorted.map((m) => (
          <li key={m.id} className="aria-notification__item">
            <Icon name={m.priority} size={40} label={m.priority === 'info' ? 'Information' : m.priority === 'caution' ? 'Caution' : 'Alarm'} />
            <div>
              <h3 className="aria-notification__title">{m.title}</h3>
              <p className="aria-notification__message">{m.message}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="aria-notification__actions">
        <Button tier="fingertip" size="m" label="OK" icon="chevron-right" intent="action" onClick={onAcknowledge} />
      </div>
    </section>
  );
}
