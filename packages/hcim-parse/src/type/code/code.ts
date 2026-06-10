import { isNullish, type Nullable } from '@minvws/mgo-utils';
import { type PrimitiveValueType } from '../../types.js';

export type MgoCode<T extends string = string> = PrimitiveValueType<'code', T>;

export function code<T extends string>(value: Nullable<T>): MgoCode<T> | undefined {
    if (isNullish(value)) return;
    return {
        _type: 'code',
        value,
    };
}
