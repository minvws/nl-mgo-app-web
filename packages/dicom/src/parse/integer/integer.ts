import { TypeParser } from '../../types/index.js';

export const parseInteger: TypeParser<number> = (value) => parseInt(value as string);
