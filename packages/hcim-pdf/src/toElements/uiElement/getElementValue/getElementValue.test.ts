import { uiFaker } from '@minvws/mgo-hcim-ui/test/shared';
import { expect, test } from 'vitest';
import { getElementValue } from './getElementValue.js';

test('returns label and display for single value', () => {
    const element = uiFaker.singleValue();

    expect(getElementValue(element)).toEqual({
        label: element.label,
        value: element.value?.display,
    });
});

test('joins multiple values with newlines', () => {
    const element = uiFaker.multipleValues();

    expect(getElementValue(element)).toEqual({
        label: element.label,
        value: element.value?.map((v) => v?.display).join('\n'),
    });
});

test('joins grouped values with blank lines between groups', () => {
    const element = uiFaker.multipleGroupedValues();

    expect(getElementValue(element)).toEqual({
        label: element.label,
        value: element.value?.map((group) => group?.map((v) => v?.display).join('\n')).join('\n\n'),
    });
});

test('returns empty value for download and reference link types', () => {
    const downloadLink = uiFaker.downloadLink();
    const referenceLink = uiFaker.referenceLink();

    expect(getElementValue(downloadLink)).toEqual({ label: downloadLink.label });
    expect(getElementValue(referenceLink)).toEqual({ label: referenceLink.label });
});

test('throws for unknown element type', () => {
    const element = uiFaker.singleValue();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect(() => getElementValue({ ...element, type: 'UNKNOWN' } as any)).toThrow(
        'Unknown UiElement type'
    );
});
