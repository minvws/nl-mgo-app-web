import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { expect, test } from 'vitest';
import { isGroup, isTextLeaf } from '../../types/index.js';
import { uiElementToElements } from './uiElement.js';

test('returns a row element', () => {
    const [row] = uiElementToElements(uiFaker.singleValue());

    expect(row?.type).toBe('row');
});

test('renders empty value text when value is undefined', () => {
    const [row] = uiElementToElements(uiFaker.referenceLink());

    expect(isGroup(row)).toBe(true);
    if (isGroup(row)) {
        const valueElement = row.children[1];
        expect(isTextLeaf(valueElement)).toBe(true);
        if (isTextLeaf(valueElement)) {
            expect(valueElement.schema.content).toBe('');
        }
    }
});

test('uses nested row with attachment icon for download types', () => {
    const [row] = uiElementToElements(uiFaker.downloadLink());

    expect(row?.type).toBe('row');
    expect(isGroup(row)).toBe(true);
    if (isGroup(row)) {
        expect(row.children.map((child) => child.type)).toEqual(['row', 'text']);
        const labelRow = row.children[0];
        if (isGroup(labelRow)) {
            expect(labelRow.children.some((child) => child.type === 'image')).toBe(true);
        }
    }
});
