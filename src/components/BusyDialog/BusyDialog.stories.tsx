import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActivityIndicator, BusyDialog } from './BusyDialog';

const meta = { title: 'Components/BusyDialog', component: BusyDialog, args: { task: 'Gathering Data…' } } satisfies Meta<typeof BusyDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Under 4 s or unknown: the indicator alone, no dialog. */
export const IndicatorOnly: Story = { render: () => <ActivityIndicator label="Gathering data" size={40} /> };
/** Past 30 s with unknown duration: elapsed time and Cancel. */
export const Indeterminate: Story = { args: { detail: 'This may take some time.', timeText: 'Less than 1 minute elapsed' } };
/** Estimable and over 4 s: a progress bar with time remaining. */
export const Progress: Story = { args: { task: 'Processing Data…', percent: 42, timeText: 'About 15 seconds remain' } };
/** On completion the dialog stays and OK becomes the action, so the user confirms the result. */
export const Done: Story = { args: { task: 'Processing Data…', percent: 100, timeText: '17 seconds elapsed', done: true } };
