import { faker } from '$test/faker';
import { setup, setupWithAppProviders, suppressConsoleError } from '$test/helpers';
import { type UiElement as UiElementData } from '@minvws/mgo-hcim-ui';
import { screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { UiElement } from './UiElement';

const hoisted = vi.hoisted(() => ({
    isDebugModeEnabled: false,
}));

vi.mock('$/debug', async (importOriginal) => {
    const actual = await importOriginal<typeof import('$/debug')>();

    return {
        ...actual,
        useDebugMode: () => hoisted.isDebugModeEnabled,
    };
});

test.each<UiElementData>([
    {
        id: faker.string.uuid(),
        type: 'SINGLE_VALUE',
        label: faker.lorem.sentence(),
        value: { display: faker.lorem.word() },
    },
    {
        id: faker.string.uuid(),
        type: 'MULTIPLE_VALUES',
        label: faker.lorem.sentence(),
        value: [{ display: faker.lorem.word() }],
    },
    {
        id: faker.string.uuid(),
        type: 'MULTIPLE_GROUPED_VALUES',
        label: faker.lorem.sentence(),
        value: [[{ display: faker.lorem.word() }], [{ display: faker.lorem.word() }]],
    },
    {
        id: faker.string.uuid(),
        label: faker.lorem.sentence(),
        type: 'REFERENCE_VALUE',
        display: faker.lorem.word(),
        reference: undefined,
    },
    {
        id: faker.string.uuid(),
        type: 'DOWNLOAD_LINK',
        label: faker.lorem.sentence(),
        url: faker.internet.url(),
    },
    {
        id: faker.string.uuid(),
        type: 'REFERENCE_LINK',
        label: faker.lorem.sentence(),
        reference: faker.lorem.word(),
    },
])('can render elements of type $type', (elementData) => {
    hoisted.isDebugModeEnabled = false;
    setupWithAppProviders(<UiElement element={elementData} />);

    switch (elementData.type) {
        case 'REFERENCE_LINK':
            expect(screen.getByTestId('description-details')).toHaveTextContent(elementData.label);
            break;
        case 'DOWNLOAD_LINK':
            screen.getByRole('link', { name: elementData.label });
            break;
        default:
            expect(screen.getByTestId('description-term')).toHaveTextContent(elementData.label);
    }
});

test('renders debug id when debug mode is enabled', () => {
    const elementData: UiElementData = {
        id: faker.string.uuid(),
        type: 'SINGLE_VALUE',
        label: faker.lorem.sentence(),
        value: { display: faker.lorem.word() },
    };

    hoisted.isDebugModeEnabled = true;
    setupWithAppProviders(<UiElement element={elementData} />);

    expect(screen.getByText(elementData.id)).toBeVisible();
    expect(screen.getByTestId('description-term')).toHaveTextContent(elementData.label);
});

test('does not render debug id when debug mode is disabled', () => {
    const elementData: UiElementData = {
        id: faker.string.uuid(),
        type: 'SINGLE_VALUE',
        label: faker.lorem.sentence(),
        value: { display: faker.lorem.word() },
    };

    hoisted.isDebugModeEnabled = false;
    setupWithAppProviders(<UiElement element={elementData} />);

    expect(screen.queryByText(elementData.id)).not.toBeInTheDocument();
});

test('throws if a type is not valid', async () => {
    hoisted.isDebugModeEnabled = false;
    const element = {
        type: 'INVALID_TYPE',
        label: faker.lorem.sentence(),
        display: faker.lorem.word(),
    } as unknown as UiElementData;

    suppressConsoleError(() => {
        expect(() => setup(<UiElement element={element} />)).toThrow(
            `Unknown UiElement type: ${element.type}`
        );
    });
});
