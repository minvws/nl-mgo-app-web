import { faker } from '@faker-js/faker';
import { expect, test } from 'vitest';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { isGroup } from '../../types/index.js';
import { uiSchemaToElements } from './uiSchema.js';

test('returns a card element', () => {
    const element = uiSchemaToElements({
        label: faker.lorem.sentence(),
        children: [uiFaker.healthUiGroup()],
    });

    expect(element.type).toBe('card');
});

test('adds ui schema label heading when there are no printable groups', () => {
    const label = faker.lorem.sentence();
    const element = uiSchemaToElements({
        label,
        children: [],
    });

    expect(element.type).toBe('card');
    expect(isGroup(element)).toBe(true);
    if (isGroup(element)) {
        expect(element.children).toHaveLength(1);
        expect(element.children[0].type).toBe('heading');
    }
});

test('omits groups with excludeFromPrint', () => {
    const element = uiSchemaToElements({
        label: faker.lorem.sentence(),
        children: [
            {
                excludeFromPrint: true,
                children: [uiFaker.uiElement()],
            },
            { children: [uiFaker.uiElement()] },
        ],
    });

    expect(element.type).toBe('card');
    expect(isGroup(element)).toBe(true);
    if (isGroup(element)) {
        expect(element.children).toHaveLength(1);
    }
});
