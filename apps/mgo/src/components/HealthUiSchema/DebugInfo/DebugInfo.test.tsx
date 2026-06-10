import { faker } from '$test/faker';
import { setup } from '$test/helpers';
import { expect, test } from 'vitest';
import { DebugInfo } from './DebugInfo';

test('renders debug id and children', () => {
    const id = faker.string.uuid();
    const childText = faker.lorem.words();
    const { getByText } = setup(
        <DebugInfo value={{ id }}>
            <span>{childText}</span>
        </DebugInfo>
    );

    expect(getByText(id)).toBeVisible();
    expect(getByText(childText)).toBeVisible();
});
