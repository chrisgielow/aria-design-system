import type { Meta, StoryObj } from '@storybook/react-vite';
import { Choice } from './Choice';

const meta = { title: 'Components/Choice', component: Choice, args: { label: 'Label' } } satisfies Meta<typeof Choice>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Checkbox: Story = {};
export const CheckboxChecked: Story = { args: { defaultChecked: true } };
export const RadioGroup: Story = {
  render: () => (
    <fieldset style={{ border: 0, padding: 0, display: 'flex', gap: 16 }}>
      <legend className="aria-visually-hidden">Route</legend>
      <Choice type="radio" name="route" label="PO" defaultChecked />
      <Choice type="radio" name="route" label="IV" />
      <Choice type="radio" name="route" label="IM" />
    </fieldset>
  ),
};
