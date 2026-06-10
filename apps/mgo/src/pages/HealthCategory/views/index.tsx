import { HealthCategoryId } from '@minvws/mgo-config';
import { type HealthCategoryView } from './HealthCategoryView';
import { SubcategoryListView } from './SubcategoryListView';
import { TimelineView } from './TimelineView';

type HealthCategoryViewsMap = Partial<Record<HealthCategoryId, HealthCategoryView>> & {
    default: HealthCategoryView;
};

export const healthCategoryViews: HealthCategoryViewsMap = {
    documents: TimelineView,
    default: SubcategoryListView,
};
