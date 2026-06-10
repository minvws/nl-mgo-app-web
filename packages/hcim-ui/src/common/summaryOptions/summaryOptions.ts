import { MgoResourceMeta } from '@minvws/mgo-hcim-parse';
import { type UiContext } from '../../context/index.js';
import { type HealthUiGroup } from '../../types/index.js';

export function summaryOptions(
    { formatMessage }: UiContext,
    resource: MgoResourceMeta
): HealthUiGroup {
    return {
        id: formatMessage(`summary.options`),
        label: formatMessage(`summary.options`),
        excludeFromPrint: true,
        children: [
            {
                id: `summary.show_details`,
                type: 'REFERENCE_LINK',
                label: formatMessage(`summary.show_details`),
                reference: resource.referenceId,
            },
        ],
    };
}
