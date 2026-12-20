import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notification } from './Notification';

const meta = { title: 'Components/Notification', component: Notification } satisfies Meta<typeof Notification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = { args: { messages: [{ id: '1', priority: 'info', title: 'New Policy', message: 'Override removals now need a witness. Ask a second nurse before you continue.' }] } };
export const Caution: Story = { args: { messages: [{ id: '1', priority: 'caution', title: 'Door Open', message: 'Drawer 3 is still open. Close it fully to continue.' }] } };
export const Alarm: Story = { args: { messages: [{ id: '1', priority: 'alarm', title: 'Warning: Air in Line', message: 'Infusion paused. Clear the air from the line, then press OK to resume.' }] } };
/** Stacked messages sort by priority, highest first, regardless of arrival order. */
export const Multiple: Story = {
  args: { messages: [
    { id: '1', priority: 'caution', title: 'Door Open', message: 'Drawer 3 is still open. Close it fully to continue.' },
    { id: '2', priority: 'alarm', title: 'Warning: Air in Line', message: 'Infusion paused. Clear the air from the line, then press OK to resume.' },
  ] },
};
