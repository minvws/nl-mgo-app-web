import { Stack, Text } from '@minvws/mgo-ui';

import { useIntl } from '$/intl';
import { ResourceList } from '$/pages/HealthCategory/ResourceList/ResourceList';
import { type HealthCategoryView } from './HealthCategoryView';

export const SubcategoryListView: HealthCategoryView = ({ category }) => {
    const { formatMessage } = useIntl();

    return (
        <Stack className="gap-4 md:gap-6">
            {category.subcategories.map(({ id, heading, resources }) => (
                <div key={`subcategorylist-${heading}`}>
                    <Text as="h2" id={id} className="mb-2">
                        {formatMessage(heading)}
                    </Text>

                    <ResourceList aria-labelledby={id} resources={resources} />
                </div>
            ))}
        </Stack>
    );
};
