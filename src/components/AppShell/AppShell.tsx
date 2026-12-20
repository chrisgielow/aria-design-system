import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import './AppShell.css';

export interface AppShellProps {
  /** Screen title, phrased as the task: "Select Meds to Remove". */
  title: string;
  /** Signed-in user's first name. */
  user: string;
  /** Station and profile, shown bottom left, such as "MedStation · ICU5 Profile". */
  station: string;
  /** Formatted date and time, shown bottom right. */
  timestamp: string;
  onHome?: () => void;
  onLogOut?: () => void;
  /** Left column: patient summary and patient navigation. */
  sidebar?: ReactNode;
  /** Bottom-right actions. Put the one `action` button last. */
  actions?: ReactNode;
  children: ReactNode;
}

/** Frame for every dispensing screen: header with task title, patient sidebar, main panel, action bar and status footer. */
export function AppShell({ title, user, station, timestamp, onHome, onLogOut, sidebar, actions, children }: AppShellProps) {
  return (
    <div className="aria-shell">
      <header className="aria-shell__header">
        <span className="aria-shell__brand">spinco</span>
        <nav className="aria-shell__nav" aria-label="Session">
          <Button tier="fingertip" label="Home" icon="home" className="aria-shell__navbtn" onClick={onHome} />
          <Button tier="fingertip" size="l" label={`${user}, Log Out`} icon="chevron-right" className="aria-shell__navbtn" onClick={onLogOut} />
        </nav>
        <h1 className="aria-shell__title">{title}</h1>
      </header>
      <aside className="aria-shell__sidebar">{sidebar}</aside>
      <main className="aria-shell__main">{children}</main>
      <div className="aria-shell__actions">{actions}</div>
      <footer className="aria-shell__footer"><span>{station}</span><span>{timestamp}</span></footer>
    </div>
  );
}

export interface PatientSummaryProps {
  name: string;
  id: string;
  dob: string;
  location: string;
  /** Always shown. Use "None reported" rather than leaving it blank. */
  allergies: string;
}

/** Patient identity block. Two identifiers (name and DOB or ID) are always visible while medications are on screen. */
export function PatientSummary({ name, id, dob, location, allergies }: PatientSummaryProps) {
  return (
    <section aria-label="Patient" className="aria-patient">
      <h2 className="aria-patient__name">{name}</h2>
      <dl className="aria-patient__dl">
        <dt>ID:</dt><dd>{id}</dd><dt>DOB:</dt><dd>{dob}</dd><dt>Loc:</dt><dd>{location}</dd>
      </dl>
      <p className="aria-patient__allergy"><span>Allergies:</span><br />{allergies}</p>
    </section>
  );
}
