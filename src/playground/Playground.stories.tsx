import type { Meta, StoryObj } from '@storybook/react-vite';
import { Playground } from './Playground';

/**
 * Change any token and watch every component update. Contrast is re-checked live.
 * Export saves your edits; run `npm run tokens:apply aria-tokens-export.json` to write them into the token files.
 */
const meta = {
  title: 'Playground',
  component: Playground,
  parameters: { layout: 'fullscreen', a11y: { test: 'off' } },
  tags: ['!manifest'],
} satisfies Meta<typeof Playground>;
export default meta;
export const Tokens: StoryObj<typeof meta> = {};
