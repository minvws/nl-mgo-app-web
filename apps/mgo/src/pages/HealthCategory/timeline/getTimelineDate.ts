import { type Resource } from '$/store';
import { MgoResourceWithProfile } from '@minvws/mgo-hcim';
import {
    type TimelineDateResolver,
    type TimelineDateValue,
    timelineDateResolvers,
} from './timelineDateResolvers';

function normalizeTimelineDate(dateValue: TimelineDateValue): Date | undefined {
    if (!dateValue) {
        return;
    }

    const timelineDate = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;

    if (Number.isNaN(timelineDate.getTime())) {
        return;
    }

    return timelineDate;
}

export function getTimelineDate(resource: Resource) {
    const mgoResource = resource.mgoResource;
    const profile = mgoResource.profile;
    const dateResolver = timelineDateResolvers[profile] as
        | TimelineDateResolver<typeof profile>
        | undefined;

    if (!dateResolver) {
        return;
    }

    const dateValue = dateResolver(mgoResource as MgoResourceWithProfile<typeof profile>);

    return normalizeTimelineDate(dateValue);
}
