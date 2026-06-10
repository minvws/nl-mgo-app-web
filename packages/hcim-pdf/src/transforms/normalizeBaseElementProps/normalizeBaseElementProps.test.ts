import { expect, test } from 'vitest';
import { normalizeBaseElementProps } from './normalizeBaseElementProps.js';

const zeroSpacing = { top: 0, bottom: 0, left: 0, right: 0 };

test('fills missing margin and padding with zero', () => {
    expect(normalizeBaseElementProps({})).toEqual({
        margin: zeroSpacing,
        padding: zeroSpacing,
    });
});

test('merges defaults and props with props taking precedence', () => {
    expect(
        normalizeBaseElementProps(
            { margin: { top: 16 }, padding: { right: 8 } },
            { margin: { top: 8, bottom: 4 }, padding: { left: 2 } }
        )
    ).toEqual({
        margin: { top: 16, bottom: 4, left: 0, right: 0 },
        padding: { top: 0, bottom: 0, left: 2, right: 8 },
    });
});
