import type { Medication } from './MedList';

/** Fictional sample data. Not from a real patient or facility. */
export const sampleMeds: Medication[] = [
  { id: '848', brand: 'Amphojel', strength: '320 mg/5 mL Suspension', generic: 'Aluminum Hydroxide', dose: '30 mL', route: 'PO', last: 'None in past 24 hours', order: '848', frequency: 'Every 8 hours', notes: 'PRN indigestion' },
  { id: '777', brand: 'Aspirin', strength: '81 mg Tablet EC', generic: 'Aspirin', dose: '81 mg', route: 'PO', last: 'None in past 24 hours', order: '777', frequency: 'Daily', notes: 'Give only on Mon and Wed' },
  { id: '953', brand: 'Coumadin', strength: '2.5 mg Tablet', generic: 'Warfarin', dose: '2.5 mg', route: 'PO', last: 'None in past 24 hours', order: '953', frequency: 'Every other day', notes: 'High-alert medication' },
  { id: '660', brand: 'Pepcid', strength: '20 mg Tablet', generic: 'Famotidine', dose: '20 mg', route: 'PO', last: 'None in past 24 hours', order: '660', frequency: 'Twice daily' },
];
