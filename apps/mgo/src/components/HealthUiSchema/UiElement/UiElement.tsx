import { useDebugMode } from '$/debug';
import { type UiElement as UiElementData } from '@minvws/mgo-hcim-ui';
import { type FunctionComponent, type HTMLAttributes } from 'react';
import { DebugInfo } from '../DebugInfo/DebugInfo';
import { DownloadBinary } from '../DownloadBinary/DownloadBinary';
import { DownloadLink } from '../DownloadLink/DownloadLink';
import { EmptyValue } from '../EmptyValue/EmptyValue';
import { MultipleGroupedValues } from '../MultipleGroupedValues/MultipleGroupedValues';
import { MultipleValues } from '../MultipleValues/MultipleValues';
import { ReferenceLink } from '../ReferenceLink/ReferenceLink';
import { ReferenceValue } from '../ReferenceValue/ReferenceValue';
import { SingleValue } from '../SingleValue/SingleValue';

export interface UiElementProps extends HTMLAttributes<HTMLDivElement> {
    readonly element: UiElementData;
}

type UiElementMap = {
    [K in UiElementData['type']]: FunctionComponent<{
        readonly value: Extract<UiElementData, { type: K }>;
    }>;
};

const uiElement: UiElementMap = {
    EMPTY_VALUE: EmptyValue,
    SINGLE_VALUE: SingleValue,
    REFERENCE_LINK: ReferenceLink,
    REFERENCE_VALUE: ReferenceValue,
    MULTIPLE_VALUES: MultipleValues,
    MULTIPLE_GROUPED_VALUES: MultipleGroupedValues,
    DOWNLOAD_LINK: DownloadLink,
    DOWNLOAD_BINARY: DownloadBinary,
};

export function UiElement({ element }: UiElementProps) {
    const debugMode = useDebugMode();

    const UiElement = uiElement[element.type] as FunctionComponent<{
        readonly value: typeof element;
    }>;

    if (!UiElement) {
        throw new Error(`Unknown UiElement type: ${element.type}`);
    }

    if (debugMode) {
        return (
            <DebugInfo value={element}>
                <UiElement value={element} />
            </DebugInfo>
        );
    }

    return <UiElement value={element} />;
}
