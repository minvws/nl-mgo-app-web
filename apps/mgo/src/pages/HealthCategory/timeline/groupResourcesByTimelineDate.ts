import { type Resource } from '$/store';
import { getTimelineDate } from './getTimelineDate';

export type DatedResourcesGroup = {
    date: Date;
    resources: Resource[];
};

export type GroupedTimelineResources = {
    datedGroups: DatedResourcesGroup[];
    undatedResources: Resource[];
};

type DatedResourcesGroupByDay = DatedResourcesGroup & {
    sortValue: number;
};

function toDayDate(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function groupResourcesByTimelineDate(
    resources: readonly Resource[]
): GroupedTimelineResources {
    const groupsByDay = new Map<string, DatedResourcesGroupByDay>();
    const undatedResources: Resource[] = [];

    for (const resource of resources) {
        const timelineDate = getTimelineDate(resource);

        if (!timelineDate) {
            undatedResources.push(resource);
            continue;
        }

        const dayDate = toDayDate(timelineDate);
        const dayKey = `${dayDate.getTime()}`;
        const existingGroup = groupsByDay.get(dayKey);

        if (existingGroup) {
            existingGroup.resources.push(resource);
            continue;
        }

        groupsByDay.set(dayKey, {
            date: dayDate,
            resources: [resource],
            sortValue: dayDate.getTime(),
        });
    }

    const datedGroups = [...groupsByDay.values()]
        .sort((a, b) => b.sortValue - a.sortValue)
        .map(({ sortValue: _sortValue, ...group }) => group);

    return {
        datedGroups,
        undatedResources,
    };
}
