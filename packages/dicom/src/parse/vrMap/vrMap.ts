import { TypeParser, Vr } from '../../types/index.js';
import { parseInteger } from '../integer/integer.js';
import { parseNumber } from '../number/number.js';
import { parseString } from '../string/string.js';

export const primitiveVrParserMap = {
    CS: parseString, // Code String
    PN: parseString, // Person Name
    DS: parseNumber, // Decimal String
    IS: parseInteger, // Integer String
    LO: parseString, // Long String
    LT: parseString, // Long Text
    SH: parseString, // Short String
    UI: parseString, // Unique Identifier (UID)
    DA: parseString, // Date
    TM: parseString, // Time
    US: parseNumber, // Unsigned Short
    SS: parseNumber, // Signed Short
    FL: parseNumber, // Floating Point Single
    FD: parseNumber, // Floating Point Double
} as const satisfies Partial<Record<Vr, TypeParser<unknown>>>;

export type SupportedVr = keyof typeof primitiveVrParserMap;

export type ParseVr<TVr extends SupportedVr> = ReturnType<(typeof primitiveVrParserMap)[TVr]>;
