import { expect, test } from 'vitest';
import { text } from './text.js';

test('text', () => {
    const element = text({ text: 'Value', style: { fontWeight: 'bold' } });

    expect(element).toMatchSnapshot();
});
