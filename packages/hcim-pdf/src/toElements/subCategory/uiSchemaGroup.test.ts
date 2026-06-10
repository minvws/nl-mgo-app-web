import { expect, test } from 'vitest';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { uiSchemaGroupToElements } from './uiSchemaGroup.js';

test('returns a stack when group has a label', () => {
    const element = uiSchemaGroupToElements(uiFaker.healthUiGroup());

    expect(element.type).toBe('stack');
});

test('returns a stack when label is absent', () => {
    const element = uiSchemaGroupToElements({
        children: [uiFaker.uiElement()],
    });

    expect(element.type).toBe('stack');
});
