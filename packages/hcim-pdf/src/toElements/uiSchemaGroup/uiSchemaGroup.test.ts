import { expect, test } from 'vitest';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { uiSchemaGroupToElements } from './uiSchemaGroup.js';

test('returns heading and card when group has a label', () => {
    const elements = uiSchemaGroupToElements(uiFaker.healthUiGroup());

    expect(elements.map((element) => element.type)).toEqual(['heading', 'card']);
});

test('returns only a card when group has no label', () => {
    const elements = uiSchemaGroupToElements({
        children: [uiFaker.uiElement()],
    });

    expect(elements.map((element) => element.type)).toEqual(['card']);
});
