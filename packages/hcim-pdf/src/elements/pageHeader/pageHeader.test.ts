import { expect, test } from 'vitest';
import { pageHeader } from './pageHeader.js';

test('pageHeader', () => {
    const element = pageHeader({
        heading: 'Summary',
        generatedAt: 'Saved today',
    });

    expect(element).toMatchSnapshot();
});
