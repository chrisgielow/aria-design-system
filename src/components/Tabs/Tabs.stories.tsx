import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Tabs } from './Tabs';

const meta = { title: 'Components/Tabs', component: Tabs } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Medication source', value: 'ordered', onChange: () => {},
    items: [{ id: 'ordered', label: 'Ordered' }, { id: 'all', label: 'All (Override)' }, { id: 'kits', label: 'Kits' }],
  },
  render: (args) => {
    const [v, setV] = useState(args.value);
    return <div style={{ width: 640 }}><Tabs {...args} value={v} onChange={setV}><p style={{ padding: 16 }}>Panel: {v}</p></Tabs></div>;
  },
};
