import { type HealthUiSchemaFunction } from '@minvws/mgo-hcim-ui';
import { SchemaContext } from '../../../api/schemaContext/schemaContext.js';
import { zibLaboratoryTestResultObservation } from '../zibLaboratoryTestResultObservation/zibLaboratoryTestResultObservation.js';
import { type GpLaboratoryResult } from './gpLaboratoryResult.js';
import { card } from './card.js';

export const i18n = 'r3.gp_laboratory_result';

export const summary: HealthUiSchemaFunction<GpLaboratoryResult, SchemaContext<'R3'>> = (
    resource,
    context
) => {
    return {
        ...zibLaboratoryTestResultObservation.summary(resource, context),
        id: i18n,
        label: card(resource, context).title,
    };
};
