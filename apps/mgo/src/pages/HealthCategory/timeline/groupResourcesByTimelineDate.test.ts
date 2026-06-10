import { faker } from '$test/faker';
import { beforeEach, expect, test, vi } from 'vitest';
import { groupResourcesByTimelineDate } from './groupResourcesByTimelineDate';

const hoisted = vi.hoisted(() => ({
    getTimelineDate: vi.fn(),
}));

vi.mock('./getTimelineDate', () => ({
    getTimelineDate: hoisted.getTimelineDate,
}));

beforeEach(() => {
    hoisted.getTimelineDate.mockReset();
});

test('groups resources by day and sorts groups descending', () => {
    const dayTwoResourceA = faker.custom.resource();
    const dayTwoResourceB = faker.custom.resource();
    const dayOneResource = faker.custom.resource();

    hoisted.getTimelineDate.mockImplementation(({ id }) => {
        if (id === dayTwoResourceA.id) return new Date('2026-04-30T08:00:00.000Z');
        if (id === dayTwoResourceB.id) return new Date('2026-04-30T11:00:00.000Z');
        if (id === dayOneResource.id) return new Date('2026-04-29T09:00:00.000Z');
        return undefined;
    });

    const result = groupResourcesByTimelineDate([dayOneResource, dayTwoResourceA, dayTwoResourceB]);

    expect(result.undatedResources).toEqual([]);
    expect(result.datedGroups).toHaveLength(2);
    expect(result.datedGroups[0].date.getFullYear()).toBe(2026);
    expect(result.datedGroups[0].date.getMonth()).toBe(3);
    expect(result.datedGroups[0].date.getDate()).toBe(30);
    expect(result.datedGroups[0].resources).toEqual([dayTwoResourceA, dayTwoResourceB]);
    expect(result.datedGroups[1].date.getFullYear()).toBe(2026);
    expect(result.datedGroups[1].date.getMonth()).toBe(3);
    expect(result.datedGroups[1].date.getDate()).toBe(29);
    expect(result.datedGroups[1].resources).toEqual([dayOneResource]);
});

test('puts resources without timeline date in undated list', () => {
    hoisted.getTimelineDate.mockReturnValue(undefined);
    const undatedResource = faker.custom.resource();
    const result = groupResourcesByTimelineDate([undatedResource]);

    expect(result.datedGroups).toEqual([]);
    expect(result.undatedResources).toEqual([undatedResource]);
});
