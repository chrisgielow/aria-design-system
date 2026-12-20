import { useState } from 'react';
import { AppShell, PatientSummary } from '../components/AppShell/AppShell';
import { Button } from '../components/Button/Button';
import { Tabs } from '../components/Tabs/Tabs';
import { MedList } from '../components/MedList/MedList';
import { sampleMeds } from '../components/MedList/meds.fixture';

/** Reference screen: rebuilt from the shipped "Select Meds to Remove" layout using only Aria components and tokens. */
export function SelectMedsToRemove() {
  const [tab, setTab] = useState('ordered');
  const [selected, setSelected] = useState<string[]>(['953']);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <AppShell
      title="Select Meds to Remove" user="John" station="MedStation · ICU5 Profile" timestamp="Mon Sep 18, 14:35"
      sidebar={<>
        <PatientSummary name="Pearle, Sophia Anne" id="0000000000" dob="1/1/1999" location="00" allergies="None reported" />
        <Button tier="fingertip" label="Patient Order" icon="medication" />
        <Button tier="fingertip" label="Patient Details" icon="person" />
        <Button tier="fingertip" label="Other Patients" icon="people" />
      </>}
      actions={<>
        <Button tier="thumb" size="m" label={`List Selections (${selected.length})`} disabled={selected.length === 0} />
        <Button tier="thumb" size="m" intent="action" label="Remove Selections" icon="chevron-right" disabled={selected.length === 0} />
      </>}
    >
      <Tabs label="Medication source" value={tab} onChange={setTab}
        items={[{ id: 'ordered', label: 'Ordered' }, { id: 'all', label: 'All (Override)' }, { id: 'kits', label: 'Kits' }]}>
        <div style={{ maxHeight: 440, overflow: 'auto' }}>
          <MedList label="Ordered medications for Pearle, Sophia Anne" meds={sampleMeds} selected={selected} onToggle={toggle} />
        </div>
      </Tabs>
    </AppShell>
  );
}
