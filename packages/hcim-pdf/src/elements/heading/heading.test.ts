import { expect, test } from 'vitest';
import { heading } from './heading.js';

test('heading', () => {
    const element = heading({ text: 'Title', size: 'md' });

    expect(element).toMatchSnapshot();
});
