import { expect, test } from 'vitest';
import { image } from './image.js';

test('image', () => {
    const dataUrl =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMBAJ+9s4kAAAAASUVORK5CYII=';
    const element = image({ dataUrl, width: 40, height: 20 });

    expect(element).toMatchSnapshot();
});
