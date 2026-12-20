import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MedList } from './MedList';
import { sampleMeds } from './meds.fixture';

const meta = { title: 'Components/MedList', component: MedList, parameters: { layout: 'padded' } } satisfies Meta<typeof MedList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Ordered medications', meds: sampleMeds, selected: ['953'], onToggle: () => {} },
  render: (args) => {
    const [sel, setSel] = useState(args.selected);
    return <div style={{ maxWidth: 820 }}><MedList {...args} selected={sel} onToggle={(id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])} /></div>;
  },
};
