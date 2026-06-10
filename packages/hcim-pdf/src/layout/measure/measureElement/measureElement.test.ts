import { expect, test } from 'vitest';
import { image, row, stack, text } from '../../../elements/index.js';
import { measureLeafHeight } from '../measureLeafHeight/measureLeafHeight.js';
import { measureElement } from './measureElement.js';

const dataUrl =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMBAJ+9s4kAAAAASUVORK5CYII=';

test('measures image leaf with schema width', () => {
    const element = image({ dataUrl, width: 40, height: 20, padding: { top: 2, bottom: 3 } });

    const measured = measureElement(element, 100);

    expect(measured.width).toBe(40);
    expect(measured.height).toBe(25);
});

test('measures text leaf using available content width', () => {
    const element = text({ text: 'hello', margin: { left: 5, right: 5 } });

    const measured = measureElement(element, 100);

    expect(measured.width).toBe(90);
    expect(measured.height).toBe(measureLeafHeight(element, 90));
});

test('measures stack group from stacked child heights', () => {
    const element = stack({
        children: [
            image({ dataUrl, width: 10, height: 10 }),
            image({ dataUrl, width: 10, height: 15 }),
        ],
    });

    const measured = measureElement(element, 50);

    expect(measured.width).toBe(50);
    expect(measured.height).toBe(25);
    expect(measured.children).toHaveLength(2);
});

test('measures row group using tallest child', () => {
    const element = row({
        children: [
            image({ dataUrl, width: 10, height: 10 }),
            image({ dataUrl, width: 10, height: 30 }),
        ],
    });

    const measured = measureElement(element, 100);

    expect(measured.width).toBe(100);
    expect(measured.height).toBe(30);
});
