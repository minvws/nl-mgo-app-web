import { LoadingSpinner } from '$/components/LoadingSpinner/LoadingSpinner';
import { useFailedAndPausedHealthQueries, useHealthCategoriesQuery } from '$/hooks';
import { useIntl } from '$/intl';
import { Navigate, useParamsData } from '$/routing';
import { useStore } from '$/store';
import { Heading } from '@minvws/mgo-ui';
import { Helmet } from 'react-helmet-async';
import { NotFound } from '../NotFound/NotFound';
import { ErrorNoData } from './ErrorNoData';
import { NoData } from './NoData';

import { Breadcrumbs } from '$/components/Breadcrumbs/Breadcrumbs';
import { HealthQueryErrorNotice } from '$/components/HealthQueryErrorNotice/HealthQueryErrorNotice';
import { PdfDownloadLink } from '$/components/PdfDownloadLink/PdfDownloadLink';
import { HealthCategoryId } from '@minvws/mgo-config';
import { AppMessagesIds } from '@minvws/mgo-intl';
import { useCategoryPdfBlob } from './useCategoryPdfBlob/useCategoryPdfBlob';
import { healthCategoryViews } from './views';

export function HealthCategory() {
    const { organization, healthCategory, organizationSlug } = useParamsData();
    const { formatMessage } = useIntl();
    const { createCategoryPdfBlob } = useCategoryPdfBlob();
    const allOrganizations = useStore.use.organizations();

    const organizations = organization ? [organization] : allOrganizations;

    const [categoryQuery] = useHealthCategoriesQuery({
        categories: [healthCategory],
        organizations,
    });

    const organizationsFilter = organization ? [organization] : [];
    const categoriesFilter = healthCategory ? [healthCategory] : [];

    const failedAndPausedQueries = useFailedAndPausedHealthQueries({
        organizationsFilter,
        categoriesFilter,
    });

    if (!healthCategory) {
        return <NotFound className="flex flex-col items-center text-center" />;
    }

    if (organizationSlug && !organization) {
        return <Navigate to={`/overzicht`} />;
    }

    const { isLoading, isError, isEmpty, isPaused, category } = categoryQuery;
    const heading = formatMessage(category.heading as AppMessagesIds);

    const CategoryView =
        healthCategoryViews[healthCategory.id as HealthCategoryId] ?? healthCategoryViews.default;

    return (
        <>
            <Helmet title={heading} />

            <section className="grow">
                {!isEmpty && (
                    <HealthQueryErrorNotice
                        organizationsFilter={organizationsFilter}
                        categoriesFilter={categoriesFilter}
                    />
                )}

                <div className="mb-4 flex items-center justify-between md:mb-6">
                    <Breadcrumbs />

                    <PdfDownloadLink
                        createPdfBlob={() =>
                            createCategoryPdfBlob({
                                categoryHeading: heading,
                                subCategories: category.subcategories,
                            })
                        }
                    />
                </div>

                <Heading as="h1" focusOnRender size="xl" className="mb-4 md:mb-8">
                    {heading}
                </Heading>

                <div className="pb-4 md:pb-8">
                    {isLoading ? (
                        <div className="py-8 text-center md:py-16">
                            <LoadingSpinner />
                        </div>
                    ) : isEmpty && (isError || isPaused) ? (
                        <ErrorNoData onClick={() => failedAndPausedQueries.retry()} />
                    ) : isEmpty ? (
                        <NoData />
                    ) : (
                        <CategoryView category={category} />
                    )}
                </div>
            </section>
        </>
    );
}
