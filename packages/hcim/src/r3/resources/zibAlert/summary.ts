import { common } from '@minvws/mgo-hcim-ui';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { type ZibAlert } from './zibAlert.js';

export const i18n = `r3.zib_alert`;

export const summary: SummarySchemaFunction<ZibAlert> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [ui.codeableConcept(`${i18n}.code`, resource.code)],
            },
            {
                id: `summary.${i18n}.group_period`,
                label: formatMessage(`summary.group_period`),
                children: [...ui.period(`${i18n}.period`, resource.period)],
            },
            {
                id: `summary.${i18n}.group_diagnosed_by`,
                label: formatMessage(`summary.${i18n}.group_diagnosed_by`),
                children: [
                    ui.reference(`${i18n}.author`, resource.author),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
