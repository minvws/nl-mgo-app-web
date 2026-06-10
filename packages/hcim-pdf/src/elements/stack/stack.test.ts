import { expect, test } from 'vitest';
import { text } from '../text/text.js';
import { stack } from './stack.js';

test('stack', () => {
    const child = text({ text: 'value' });
    const element = stack({ children: [child] });

    expect(element).toMatchSnapshot();
});
