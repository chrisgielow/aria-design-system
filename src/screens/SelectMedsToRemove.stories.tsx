import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectMedsToRemove } from './SelectMedsToRemove';

const meta = { title: 'Screens/Select Meds to Remove', component: SelectMedsToRemove, parameters: { layout: 'centered' } } satisfies Meta<typeof SelectMedsToRemove>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
