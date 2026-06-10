import { expect, test } from 'vitest';
import { text } from '../text/text.js';
import { row } from './row.js';

test('row', () => {
    const child = text({ text: 'value' });
    const element = row({ children: [child] });

    expect(element).toMatchSnapshot();
});
