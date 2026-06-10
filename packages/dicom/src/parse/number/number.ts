import { TypeParser } from '../../types/index.js';

export const parseNumber: TypeParser<number> = (value) => Number(value);
