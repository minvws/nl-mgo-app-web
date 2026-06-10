import { TypeParser } from '../../types/index.js';

export const parseString: TypeParser<string> = (value) => String(value);
