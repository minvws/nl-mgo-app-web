import { expect, test } from 'vitest';
import { iconText } from './iconText.js';

test('iconText', () => {
    const element = iconText({
        iconName: 'attachment',
        text: 'Attachment',
    });

    expect(element).toMatchSnapshot();
});
