import { expect, test } from 'vitest';
import { icon } from './icon.js';

test('icon', () => {
    const element = icon({ iconName: 'attachment' });

    expect(element).toMatchSnapshot();
});
