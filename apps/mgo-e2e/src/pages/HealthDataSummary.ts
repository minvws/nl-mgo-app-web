import { fhirMessage } from '@minvws/mgo-intl/test/shared';
import { type Page } from '@playwright/test';
import { HealthDataDetailPage } from './HealthDataDetail';

export class HealthDataSummaryPage extends HealthDataDetailPage {
    constructor(page: Page) {
        super(page);
    }

    buttonDetails() {
        return this.page.getByRole('link', {
            name: fhirMessage('summary.show_details'),
        });
    }
}
