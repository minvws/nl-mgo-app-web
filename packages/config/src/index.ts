/* v8 ignore start */
import commonClinicalDataset from './data-services/48-common-clinical-dataset.json' with { type: 'json' };
import generalPractitionerData from './data-services/49-general-practitioner-data.json' with { type: 'json' };
import mentalHealthCareInformation from './data-services/50-mental-health-care-information.json' with { type: 'json' };
import documentsPdfa from './data-services/51-documents-pdfa.json' with { type: 'json' };
import longTermHealthcare from './data-services/61-long-term-healthcare-information.json' with { type: 'json' };
import vaccinationImmunization from './data-services/66-vaccination-immunization.json' with { type: 'json' };
import imageAvailability from './data-services/9000002-image-availability.json' with { type: 'json' };
import {
    healthCategoriesConfig,
    LiteralHealthCategory,
    LiteralMainHealthCategory,
    LiteralSubHealthCategory,
} from './health-categories.js';

const dataServicesConfig = {
    commonClinicalDataset,
    documentsPdfa,
    generalPractitionerData,
    vaccinationImmunization,
    longTermHealthcare,
    mentalHealthCareInformation,
    imageAvailability,
};

export { dataServicesConfig, healthCategoriesConfig };

export type DataServiceConfig = (typeof dataServicesConfig)[keyof typeof dataServicesConfig];
export type DataServiceEndpointConfig = DataServiceConfig['endpoints'][number];

export type {
    HealthCategoryConfig,
    MainHealthCategoryConfig,
    SubHealthCategoryConfig,
} from './health-categories.js';

export type MainHealthCategoryId = LiteralMainHealthCategory['id'];
export type HealthCategoryId = LiteralHealthCategory['id'];
export type SubHealthCategoryId = LiteralSubHealthCategory['id'];
