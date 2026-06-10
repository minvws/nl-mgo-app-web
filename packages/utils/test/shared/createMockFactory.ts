import { Faker, faker as defaultFaker } from '@faker-js/faker';
import { defaultsDeep } from 'lodash-es';
import { type PartialDeep } from 'type-fest';
import { createSeededFaker } from './seededFaker.js';

type MockData<T> = object | Array<T>;

export type MockFactory<T extends MockData<T>> = (partialData?: PartialDeep<T>) => T;
export type SeededMockFactory<T extends MockData<T>> = MockFactory<T> & {
    seed: (seed: number) => SeededMockFactory<T>;
    withFaker: (faker: Faker) => SeededMockFactory<T>;
};

/**
 * Returns a function that can be used for creating test data.
 * The returned function will merge the default data with any partial data that is passed.
 * @example
 *
 * type Foo = {bar :string, baz: number};
 *
 * const foo = createMockFactory<Foo>(() => ({
 *   bar: faker.string.sample()
 *   bar: faker.number.int()
 * }));
 *
 * const testFoo = foo(); // { bar: 'Zo!.:*e>wR', baz: 2900970162509863 }
 * const testFoo2 = foo({bar: 'foobar'}); // { bar: 'foobar', baz: 95235991 }
 */
export function createMockFactory<T extends MockData<T>>(defaultData: () => T): MockFactory<T> {
    return (partialData) => {
        const base = defaultData();
        const isArray = Array.isArray(base);
        return defaultsDeep(isArray ? [] : {}, partialData, base);
    };
}

/**
 * Returns a function that can be used for creating deterministic test data.
 * The callback receives a local faker instance. Calling .seed(seed) or
 * .withFaker(faker) returns a new factory bound to that faker instance.
 */
export function createSeededMockFactory<T extends MockData<T>>(
    defaultData: (faker: Faker) => T
): SeededMockFactory<T> {
    const createFactoryWithFaker = (fakerInstance: Faker): SeededMockFactory<T> => {
        const factory = ((partialData?: PartialDeep<T>) => {
            const base = defaultData(fakerInstance);
            const isArray = Array.isArray(base);
            return defaultsDeep(isArray ? [] : {}, partialData, base);
        }) as SeededMockFactory<T>;

        factory.withFaker = (faker: Faker) => {
            return createFactoryWithFaker(faker);
        };

        factory.seed = (seed: number) => {
            const seededFaker = createSeededFaker(seed);
            return factory.withFaker(seededFaker);
        };

        return factory;
    };

    return createFactoryWithFaker(defaultFaker);
}
