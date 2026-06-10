import { common, optional } from '@minvws/mgo-hcim-ui';
import { type SummarySchemaFunction } from '../../../resourceTypes.js';
import { card } from './card.js';
import { ZibFamilySituation } from './zibFamilySituation.js';

export const i18n = `r3.zib_family_situation`;

export const summary: SummarySchemaFunction<ZibFamilySituation> = (resource, context) => {
    const { ui, formatMessage } = context;

    return {
        id: i18n,
        label: card(resource, context).title,
        children: [
            {
                children: [
                    ui.codeableConcept(
                        `${i18n}.component.family_composition.value_codeable_concept`,
                        resource.component?.familyComposition?.valueCodeableConcept
                    ),
                    ...optional(ui.string(`${i18n}.comment`, resource.comment)),
                ],
            },
            {
                id: `summary.${i18n}.group_children`,
                label: formatMessage(`summary.${i18n}.group_children`),
                children: [
                    ui.quantity(
                        `${i18n}.component.number_of_children.value_quantity`,
                        resource.component?.numberOfChildren?.valueQuantity
                    ),
                    ui.quantity(
                        `${i18n}.component.number_of_children_living_at_home.value_quantity`,
                        resource.component?.numberOfChildrenLivingAtHome?.valueQuantity
                    ),
                ],
            },
            ...(resource.children?.map((child, index) => ({
                id: `${i18n}.children`,
                label: formatMessage(`summary.${i18n}.group_child`, { index: index + 1 }),
                children: [
                    ui.dateTime(`${i18n}.children.date_time`, child.dateTime),
                    ui.boolean(`${i18n}.children.living_at_home`, child.livingAtHome),
                ],
            })) ?? []),
            {
                id: `summary.group_recorded_by`,
                label: formatMessage(`summary.group_recorded_by`),
                children: [
                    ui.reference(`fhir.x.performer`, resource.performer),
                    common.organization(context, context.organization),
                ],
            },
            common.summaryOptions(context, resource),
        ],
    };
};
