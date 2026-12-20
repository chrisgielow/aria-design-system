import { Button } from '../Button/Button';
import './BusyDialog.css';

export interface ActivityIndicatorProps {
  /** Accessible status text, such as "Gathering data". */
  label: string;
  size?: number;
}

/** Ring that rotates clockwise once every 4 s in 45-degree steps. Use alone when the wait is unknown or under 4 s. */
export function ActivityIndicator({ label, size = 32 }: ActivityIndicatorProps) {
  return (
    <span role="status" className="aria-activity" style={{ width: size, height: size }}>
      <span className="aria-visually-hidden">{label}</span>
    </span>
  );
}

export interface BusyDialogProps {
  /** What the system is doing, such as "Gathering Data…". */
  task: string;
  /** Optional reassurance, such as "This may take some time." */
  detail?: string;
  /** 0–100 when progress is known. Omit for an indeterminate wait. */
  percent?: number;
  /** Plain-language time, such as "About 15 seconds remain" or "1 hour 45 minutes elapsed". */
  timeText?: string;
  /** Finished: header reads "Done!", Cancel disables, OK enables. The dialog stays until OK. */
  done?: boolean;
  onCancel?: () => void;
  onOk?: () => void;
}

/**
 * Dialog for long waits. Use when the wait passes 30 s, or when progress can be estimated and exceeds 4 s.
 * See `useBusyPhase` for the timing logic.
 */
export function BusyDialog({ task, detail, percent, timeText, done = false, onCancel, onOk }: BusyDialogProps) {
  return (
    <section role="dialog" aria-label={done ? 'Done' : 'Please wait'} className="aria-busy">
      <h2 className="aria-busy__header">{done ? 'Done!' : 'Please Wait'}</h2>
      <div className="aria-busy__body">
        {percent === undefined ? (
          <div className="aria-busy__row">{!done && <ActivityIndicator label={task} />}<p className="aria-busy__task">{task}{detail && <><br />{detail}</>}</p></div>
        ) : (
          <>
            <p className="aria-busy__task">{task}</p>
            <div className="aria-busy__bar-row">
              <progress className="aria-busy__bar" max={100} value={percent} aria-label={task} />
              <span className="aria-busy__pct">{percent}%</span>
            </div>
          </>
        )}
        {timeText && <p className="aria-busy__time" aria-live="polite">{timeText}</p>}
      </div>
      <div className="aria-busy__actions">
        <Button tier="fingertip" label="Cancel" disabled={done} onClick={onCancel} intent={done ? 'neutral' : 'action'} />
        <Button tier="fingertip" label="OK" disabled={!done} onClick={onOk} intent={done ? 'action' : 'neutral'} />
      </div>
    </section>
  );
}
