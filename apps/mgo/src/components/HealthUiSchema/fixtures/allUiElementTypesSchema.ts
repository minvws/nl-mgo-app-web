import { type Faker } from '@faker-js/faker';
import { type HealthUiSchema } from '@minvws/mgo-hcim-ui';
import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';

export function allUiElementTypesSchema(faker: Faker): HealthUiSchema {
    return {
        ...uiFaker.healthUiSchema.withFaker(faker)(),
        children: [
            {
                label: 'Group 1',
                children: [
                    {
                        ...uiFaker.singleValue.withFaker(faker)({
                            label: 'Single Value',
                        }),
                    },
                    {
                        ...uiFaker.multipleValues.withFaker(faker)({
                            label: 'Multiple Values',
                        }),
                    },
                    {
                        ...uiFaker.multipleGroupedValues.withFaker(faker)({
                            label: 'Multiple Grouped Values',
                        }),
                    },
                    {
                        ...uiFaker.referenceValue.withFaker(faker)({
                            label: 'Reference Value',
                        }),
                    },
                    {
                        ...uiFaker.downloadLink.withFaker(faker)({
                            label: 'Download Link',
                        }),
                    },
                    {
                        ...uiFaker.downloadBinary.withFaker(faker)({
                            label: 'Download Binary',
                        }),
                    },
                    {
                        ...uiFaker.referenceLink.withFaker(faker)({
                            label: 'Reference Link',
                        }),
                    },
                ],
            },
        ],
    };
}
