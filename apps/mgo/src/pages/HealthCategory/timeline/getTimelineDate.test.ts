import { faker } from '$test/faker';
import { beforeEach, expect, test, vi } from 'vitest';
import { getTimelineDate } from './getTimelineDate';
import { TimelineDateResolverMap } from './timelineDateResolvers';

const hoisted = vi.hoisted(() => ({
    timelineDateResolvers: {} as TimelineDateResolverMap,
}));

vi.mock('./timelineDateResolvers', () => ({
    timelineDateResolvers: hoisted.timelineDateResolvers,
}));

beforeEach(() => {
    for (const key of Object.keys(hoisted.timelineDateResolvers)) {
        delete hoisted.timelineDateResolvers[key as keyof TimelineDateResolverMap];
    }
});

test('getTimelineDate returns undefined for unknown profile', () => {
    const resource = faker.custom.resource();
    expect(getTimelineDate(resource)).toBeUndefined();
});

test('getTimelineDate returns undefined for invalid indexed date value', () => {
    const resource = faker.custom.resource();
    const { profile } = resource.mgoResource;

    hoisted.timelineDateResolvers[profile] = () => 'not-a-date';

    expect(getTimelineDate(resource)).toBeUndefined();
});

test('getTimelineDate returns undefined when resolver has no date value', () => {
    const resource = faker.custom.resource();
    const { profile } = resource.mgoResource;

    hoisted.timelineDateResolvers[profile] = () => undefined;

    expect(getTimelineDate(resource)).toBeUndefined();
});

test('getTimelineDate resolves indexed date for document profile', () => {
    const resource = faker.custom.resource();
    const { profile } = resource.mgoResource;

    hoisted.timelineDateResolvers[profile] = () => '2026-04-30T10:00:00.000Z';

    expect(getTimelineDate(resource)).toEqual(new Date('2026-04-30T10:00:00.000Z'));
});

test('getTimelineDate supports resolvers that return Date values', () => {
    const resource = faker.custom.resource();
    const { profile } = resource.mgoResource;

    const expectedDate = new Date('2026-04-30T10:00:00.000Z');
    hoisted.timelineDateResolvers[profile] = () => expectedDate;

    expect(getTimelineDate(resource)).toEqual(expectedDate);
});
