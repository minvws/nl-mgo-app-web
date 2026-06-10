import { expectMeasuredOutlinesSnapshot } from '$test';
import { createSeededFaker } from '@minvws/mgo-utils/test/shared';
import { expect, test } from 'vitest';
import { image, text } from '../../../elements/index.js';
import { createA4BlankPdf } from '../../../template/createA4BlankPdf/createA4BlankPdf.js';
import { measureLeafHeight } from './measureLeafHeight.js';

const basePdf = createA4BlankPdf();

test('1: measures element height with padding', async () => {
    const faker = createSeededFaker(1);
    const [top, right, , left] = basePdf.padding;
    const width = basePdf.width - left - right;

    const element = text({
        text: faker.lorem.paragraphs(4),
        padding: { top: 4, bottom: 10 },
    });

    const height = measureLeafHeight(element, width);

    const positionedSchema = {
        ...element.schema,
        position: { x: left, y: top + element.padding.top },
        width,
        height: height - element.padding.top,
    };

    await expectMeasuredOutlinesSnapshot({
        basePdf,
        schema: [positionedSchema],
        outlines: [
            {
                x: positionedSchema.position.x,
                y: top,
                width: positionedSchema.width,
                height,
            },
        ],
        snapshotPath: './fixtures/1-element-with-padding.snap.pdf',
    });
});

test('2: measures image height with padding', () => {
    const element = image({
        dataUrl:
            'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMBAJ+9s4kAAAAASUVORK5CYII=',
        width: 40,
        height: 20,
        padding: { top: 2, bottom: 3 },
    });

    const height = measureLeafHeight(element, 100);

    expect(height).toBe(25);
});
