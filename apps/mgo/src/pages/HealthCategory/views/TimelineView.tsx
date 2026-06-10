import { ResourceList } from '$/pages/HealthCategory/ResourceList/ResourceList';
import { Timeline } from '@minvws/mgo-ui';

import { useIntl } from '$/intl';
import { groupResourcesByTimelineDate } from '../timeline/groupResourcesByTimelineDate';
import { useTimelineDateLabel } from '../timeline/useTimelineDateLabel';
import { type HealthCategoryView } from './HealthCategoryView';

export const TimelineView: HealthCategoryView = ({ category }) => {
    const { formatMessage } = useIntl();
    const getTimelineDateLabel = useTimelineDateLabel();
    const allResources = category.subcategories.flatMap(({ resources }) => resources);
    const { datedGroups, undatedResources } = groupResourcesByTimelineDate(allResources);

    return (
        <Timeline>
            {datedGroups.map(({ date, resources }) => {
                const label = getTimelineDateLabel(date);

                return (
                    <Timeline.Item key={date.toISOString()} label={label}>
                        <ResourceList resources={resources} />
                    </Timeline.Item>
                );
            })}

            {undatedResources.length > 0 && (
                <Timeline.Item label={formatMessage('common.unknown_date')} variant="undated">
                    <ResourceList resources={undatedResources} />
                </Timeline.Item>
            )}
        </Timeline>
    );
};
