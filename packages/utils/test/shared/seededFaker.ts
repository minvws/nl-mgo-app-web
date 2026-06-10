import { Faker, en } from '@faker-js/faker';

export function createSeededFaker(seed: number): Faker {
    return new Faker({
        locale: en,
        seed: Math.trunc(seed),
    });
}
