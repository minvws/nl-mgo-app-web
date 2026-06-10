export interface DateTimeField {
    _type: 'dateTime';
    value: string;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function parseExportedRecord() {
    return {
        referenceId: 'Record/1' as `${string}/${string}`,
        startDateTime: undefined as DateTimeField | undefined,
        endDateTime: undefined as DateTimeField | undefined,
    };
}

export type ExportedRecord = ReturnType<typeof parseExportedRecord>;
