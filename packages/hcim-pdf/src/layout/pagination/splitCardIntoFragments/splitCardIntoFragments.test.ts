import { expect, test } from 'vitest';
import { card, text } from '../../../elements/index.js';
import { ContentBounds } from '../../../types/index.js';
import { isGroup } from '../../../types/typeguards.js';
import { splitCardIntoFragments } from './splitCardIntoFragments.js';

const pageBounds: ContentBounds = {
    x: 0,
    y: 0,
    width: 150,
    height: 100,
};

function cardWithTextChildren(count: number, wordsPerChild = 15) {
    return card({
        children: Array.from({ length: count }, (_, index) =>
            text({ text: `${index + 1}: ${'word '.repeat(wordsPerChild)}` })
        ),
    });
}

test('returns original card when it fits on one page', () => {
    const smallCard = card({ children: [text({ text: 'short' })] });

    const fragments = splitCardIntoFragments(smallCard, 0, pageBounds);

    expect(fragments).toEqual([smallCard]);
});

test('splits oversized card into multiple card fragments', () => {
    const oversizedCard = cardWithTextChildren(30);

    const fragments = splitCardIntoFragments(oversizedCard, 0, pageBounds);

    expect(fragments.length).toBeGreaterThan(1);
    expect(fragments.every((fragment) => fragment.type === 'card')).toBe(true);
    expect(
        fragments.reduce(
            (childCount, fragment) =>
                childCount + (isGroup(fragment) ? fragment.children.length : 0),
            0
        )
    ).toBe(30);
});

test('uses firstFragmentHeight for the first fragment only', () => {
    const oversizedCard = cardWithTextChildren(30);

    const fullPageFragments = splitCardIntoFragments(oversizedCard, 0, pageBounds);
    const tightFirstFragments = splitCardIntoFragments(oversizedCard, 40, pageBounds);

    expect(fullPageFragments.length).toBeGreaterThan(1);
    expect(tightFirstFragments.length).toBeGreaterThan(1);

    const fullPageFirst = fullPageFragments[0];
    const tightFirst = tightFirstFragments[0];
    expect(isGroup(fullPageFirst)).toBe(true);
    expect(isGroup(tightFirst)).toBe(true);
    if (isGroup(fullPageFirst) && isGroup(tightFirst)) {
        expect(tightFirst.children.length).toBeLessThanOrEqual(fullPageFirst.children.length);
    }
});

test('retries first fragment with full page height when initial space is too small', () => {
    const oversizedCard = card({
        children: [text({ text: 'word '.repeat(30) })],
    });

    const fragments = splitCardIntoFragments(oversizedCard, 5, pageBounds);

    expect(fragments).toHaveLength(1);
    expect(fragments[0]?.type).toBe('card');
});

test('still makes progress when a single child exceeds page height', () => {
    const oversizedCard = card({
        children: [text({ text: 'word '.repeat(500) })],
    });

    const fragments = splitCardIntoFragments(oversizedCard, 0, pageBounds);

    expect(fragments).toHaveLength(1);
    expect(fragments[0]?.type).toBe('card');
});
