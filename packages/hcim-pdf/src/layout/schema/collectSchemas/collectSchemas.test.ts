import { expect, test } from 'vitest';
import { card, stack, text } from '../../../elements/index.js';
import { positionElements } from '../../position/positionElements/positionElements.js';
import { collectSchemas } from './collectSchemas.js';

const bounds = { x: 0, y: 0, width: 100, height: 200 };

test('collects leaf schema with position and size', () => {
    const positioned = positionElements([text({ text: 'hello' })], bounds);
    const schemas = collectSchemas(positioned);

    expect(schemas).toHaveLength(1);
    expect(schemas[0]).toMatchObject({
        type: 'text',
        content: 'hello',
        position: { x: 0, y: 0 },
        width: positioned[0]?.width,
        height: positioned[0]?.height,
    });
});

test('collects card background schema and nested child schemas', () => {
    const positioned = positionElements([card({ children: [text({ text: 'in card' })] })], bounds);
    const schemas = collectSchemas(positioned);

    expect(schemas.some((schema) => schema.type === 'rectangle')).toBe(true);
    expect(schemas.some((schema) => schema.type === 'text' && schema.content === 'in card')).toBe(
        true
    );
});

test('collects only child schemas for groups without background', () => {
    const positioned = positionElements([stack({ children: [text({ text: 'stacked' })] })], bounds);
    const schemas = collectSchemas(positioned);

    expect(schemas).toHaveLength(1);
    expect(schemas[0]).toMatchObject({ type: 'text', content: 'stacked' });
});

test('returns empty array for empty input', () => {
    expect(collectSchemas([])).toEqual([]);
});
