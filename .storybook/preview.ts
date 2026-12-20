import type { Preview } from '@storybook/react-vite';
import '../src/styles/base.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: { options: { canvas: { name: 'Canvas', value: '#FAFAFA' } } },
    // Fail the a11y check on violations, not just warn. Medical UI gets no pass.
    a11y: { test: 'error' },
  },
  initialGlobals: { backgrounds: { value: 'canvas' } },
};
export default preview;
