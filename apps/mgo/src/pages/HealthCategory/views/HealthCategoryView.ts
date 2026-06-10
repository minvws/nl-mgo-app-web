import { HealthCategoryWithResources } from '$/hooks/useHealthCategoriesQuery/useHealthCategoriesQuery';
import { ComponentType } from 'react';

export type HealthCategoryView = ComponentType<{
    readonly category: HealthCategoryWithResources;
}>;
