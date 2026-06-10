import type { UiElement } from '@minvws/mgo-hcim-ui';

export function getElementValue(element: UiElement): { label: string; value?: string } {
    switch (element.type) {
        case 'EMPTY_VALUE':
            return { label: element.label, value: element.display };
        case 'SINGLE_VALUE':
            return { label: element.label, value: element.value?.display };
        case 'MULTIPLE_VALUES':
            return {
                label: element.label,
                value: element.value?.map((v) => v?.display).join('\n'),
            };
        case 'MULTIPLE_GROUPED_VALUES':
            return {
                label: element.label,
                value: element.value?.map((v) => v?.map((v) => v?.display).join('\n')).join('\n\n'),
            };
        case 'REFERENCE_VALUE':
            return { label: element.label, value: element.display };
        case 'DOWNLOAD_LINK':
        case 'DOWNLOAD_BINARY':
            return { label: element.label };
        case 'REFERENCE_LINK':
            return { label: element.label };
        default:
            throw new Error('Unknown UiElement type');
    }
}
