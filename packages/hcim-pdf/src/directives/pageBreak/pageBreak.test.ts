import { expect, test } from 'vitest';
import { pageBreak } from './pageBreak.js';

test('pageBreak', () => {
    expect(pageBreak()).toMatchSnapshot();
});
