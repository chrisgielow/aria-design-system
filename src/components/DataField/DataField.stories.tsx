import type { Meta, StoryObj } from '@storybook/react-vite';
import { DataField } from './DataField';

const meta = { title: 'Components/DataField', component: DataField, args: { label: 'Label' } } satisfies Meta<typeof DataField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { defaultValue: 'Text 123' } };
export const Required: Story = { args: { required: true, label: 'Witness ID' } };
export const WithPrompt: Story = { args: { label: 'DOB', prompt: 'MM/DD/YYYY' } };
export const Search: Story = { args: { label: 'Search medications', hideLabel: true, prompt: 'Search', search: true } };
export const Dose: Story = { args: { label: 'Dose', defaultValue: '2.5', unit: 'mg', inputMode: 'decimal' } };
