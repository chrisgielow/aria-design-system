import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { label: 'Button Label', tier: 'thumb', size: 'auto' },
  argTypes: { icon: { control: 'select', options: [undefined, 'person', 'people', 'home', 'chevron-right', 'medication'] } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The default thumb button. Use for most actions in a workflow. */
export const Thumb: Story = { args: { icon: 'people' } };

/** Fingertip tier for dense, secondary controls such as Home or sort. */
export const Fingertip: Story = { args: { tier: 'fingertip', label: 'Home', icon: 'home' } };

/** Palm tier for primary actions done with gloves or at arm's length. */
export const Palm: Story = { args: { tier: 'palm', size: 'm', label: 'Longform Button Label', icon: 'people' } };

/** The one default action on a screen. Pear Green, chevron to signal it moves the workflow forward. */
export const Action: Story = { args: { intent: 'action', label: 'Remove Selections', icon: 'chevron-right', size: 'm' } };

/** Required: the user must act on this before continuing. */
export const Required: Story = { args: { required: true, label: 'Witness', icon: 'person' } };

/** Multi-select highlight. Toggles `aria-pressed`. */
export const Selected: Story = { args: { selected: true, label: 'Kits', icon: 'medication' } };

export const Disabled: Story = { args: { disabled: true, label: 'Label', icon: 'people' } };

/** Icon-only buttons keep a label for screen readers. */
export const IconOnly: Story = { args: { tier: 'thumb', size: 's', iconOnly: true, label: 'Other patients', icon: 'people' } };

/** Every tier and width, as in the Aria spec sheet. */
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['fingertip', 'thumb', 'palm'] as const).map((tier) => (
        <div key={tier} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          {(['s', 'm', 'l'] as const).map((size) => (
            <Button key={size} tier={tier} size={size} label={size === 's' ? 'OK' : 'Typical Button Label'} icon={size === 's' ? undefined : 'people'} />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

/** State matrix from the spec: rows are styles, columns are default, pressed (simulated) and disabled. */
export const States: Story = {
  render: () => {
    const rows = [
      ['Normal', {}], ['Alternate', { alternate: true }], ['Required', { required: true }],
      ['Default (action)', { intent: 'action' as const }], ['Highlight (multi-select)', { selected: true }],
    ] as const;
    return (
      <table style={{ borderSpacing: 12 }}>
        <thead><tr><th><span className="aria-visually-hidden">Style</span></th><th>Default</th><th>Disabled</th></tr></thead>
        <tbody>
          {rows.map(([name, p]) => (
            <tr key={name}><th style={{ textAlign: 'left' }}>{name}</th>
              <td><Button tier="fingertip" label="Label" icon="people" {...p} /></td>
              <td><Button tier="fingertip" label="Label" icon="people" disabled {...p} /></td></tr>
          ))}
        </tbody>
      </table>
    );
  },
};
