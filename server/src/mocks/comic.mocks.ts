import type { Comic, ComicsRepository } from "@/repositories/comics.repository.interface.js";
import { faker } from "@faker-js/faker";
import { mock } from "vitest-mock-extended";

export const comicsRepository = mock<ComicsRepository>();

export const mockComic = (options: {
    id?: number,
    name?: string,
    price?: number,
    stock?: number,
    isActive?: boolean
} = {}): Comic => {
    const createdAt = faker.date.past();

    return {
        id: options.id ?? 1,
        name: options.name ?? faker.book.title(),
        stock: options.stock ?? faker.number.int({min: 1, max: 999}),
        price: options.price ?? faker.number.float({min: 4.95, max: 1000}),
        isActive: options.isActive ?? true,
        createdAt,
        updatedAt: faker.date.between({ from: createdAt, to: new Date() }),
    }
}