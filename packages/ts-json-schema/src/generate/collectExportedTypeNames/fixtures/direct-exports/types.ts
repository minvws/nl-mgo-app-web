/* eslint-disable @typescript-eslint/ban-ts-comment */
export interface ExportedInterface {
    id: string;
}

export type ExportedType = {
    name: string;
};

// @ts-ignore
// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface NotExported {
    hidden: boolean;
}
