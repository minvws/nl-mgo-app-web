import { Schema, type Template } from '@pdfme/common';
import type { image, rectangle, text } from '@pdfme/schemas';
import { OmitIndexSignature } from 'type-fest';
import { Font } from '../fonts/index.js';
export type PdfSchemaElement = Template['schemas'][number][number];

type PdfMeSchemaTypes = {
    text: typeof text.pdf;
    rectangle: typeof rectangle.pdf;
    image: typeof image.pdf;
};
type StrictSchema = OmitIndexSignature<Schema>;
type ExtractSchemaOptions<T extends keyof PdfMeSchemaTypes> = Omit<
    OmitIndexSignature<Parameters<PdfMeSchemaTypes[T]>[0]['schema'] & { type: T }>,
    keyof StrictSchema
>;
type TextSchemaOptions = ExtractSchemaOptions<'text'>;
type RectangleSchemaOptions = ExtractSchemaOptions<'rectangle'>;
type ImageSchemaOptions = ExtractSchemaOptions<'image'>;

export type TextSchema = Partial<TextSchemaOptions> &
    StrictSchema & {
        type: 'text';
        content: string;
        readOnly: true;
        fontName: Font;
    };

type TypeOptions = {
    text: Partial<TextSchemaOptions> & {
        content: string;
        readOnly: true;
    };
    rectangle: Partial<RectangleSchemaOptions>;
    image: Partial<ImageSchemaOptions> & {
        src: string;
        width: number;
        height: number;
        content?: string;
        readOnly?: true;
    };
};

export type SchemaTypes = keyof TypeOptions;

export type BaseSchema<T extends SchemaTypes> = {
    name: string;
    type: T;
} & TypeOptions[T];
