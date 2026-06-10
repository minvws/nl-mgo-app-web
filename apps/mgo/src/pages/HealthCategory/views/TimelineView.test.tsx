import { faker } from '$test/faker';
import { setupWithAppProviders } from '$test/helpers';
import { appMessage } from '@minvws/mgo-intl/test/shared';
import { screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { TimelineView } from './TimelineView';

const hoisted = vi.hoisted(() => ({
    groupResourcesByTimelineDate: vi.fn(),
}));

vi.mock('$/hooks', () => ({
    useHcim: () => ({
        getCard: (resource: { id: string }) => ({
            title: `title-${resource.id}`,
            description: `description-${resource.id}`,
        }),
    }),
}));

vi.mock('../timeline/groupResourcesByTimelineDate', () => ({
    groupResourcesByTimelineDate: hoisted.groupResourcesByTimelineDate,
}));

beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-04-30T12:00:00.000Z'));
    hoisted.groupResourcesByTimelineDate.mockReset();
});

afterEach(() => {
    vi.useRealTimers();
});

test('renders dated and undated timeline items', () => {
    const datedResource = faker.custom.resource();
    const undatedResource = faker.custom.resource();
    const category = { subcategories: [{ resources: [datedResource, undatedResource] }] };
    hoisted.groupResourcesByTimelineDate.mockReturnValue({
        datedGroups: [{ date: new Date('2026-04-30T09:00:00.000Z'), resources: [datedResource] }],
        undatedResources: [undatedResource],
    });

    setupWithAppProviders(<TimelineView category={category as never} />);

    expect(screen.getByText(appMessage('common.today'))).toBeInTheDocument();
    expect(screen.getByText(appMessage('common.unknown_date'))).toBeInTheDocument();
    expect(screen.getByText(`title-${datedResource.id}`)).toBeInTheDocument();
    expect(screen.getByText(`title-${undatedResource.id}`)).toBeInTheDocument();
});

test('does not render undated timeline item when there are no undated resources', () => {
    const datedResource = faker.custom.resource();
    const category = { subcategories: [{ resources: [datedResource] }] };
    hoisted.groupResourcesByTimelineDate.mockReturnValue({
        datedGroups: [{ date: new Date('2026-04-30T09:00:00.000Z'), resources: [datedResource] }],
        undatedResources: [],
    });

    setupWithAppProviders(<TimelineView category={category as never} />);

    expect(screen.getByText(appMessage('common.today'))).toBeInTheDocument();
    expect(screen.queryByText(appMessage('common.unknown_date'))).not.toBeInTheDocument();
    expect(screen.getByText(`title-${datedResource.id}`)).toBeInTheDocument();
});
