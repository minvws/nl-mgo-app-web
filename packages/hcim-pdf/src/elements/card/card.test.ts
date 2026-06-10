import { expect, test } from 'vitest';
import { text } from '../text/text.js';
import { card } from './card.js';

test('card', () => {
    const child = text({ text: 'child' });
    const element = card({ children: [child] });

    expect(element).toMatchSnapshot();
});
