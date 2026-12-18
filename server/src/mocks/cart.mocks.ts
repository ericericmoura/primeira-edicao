import type { Cart, CartsRepository } from "@/repositories/carts.repository.interface.js";
import { faker } from "@faker-js/faker";
import type { Comic, IncludedComic } from "@/repositories/comics.repository.interface.js";
import { mock } from "vitest-mock-extended";

export const cartsRepository = mock<CartsRepository>();

export const mockCart = (options: {
    id      ?: number,
    userId  ?: number,
    comicId ?: number,
    amount  ?: number,
    comic   ?: Comic
} = {}): Cart => {
    const createdAt = faker.date.past();

    return {
        id: options.id ?? 1,
        amount: options.amount ?? 1,
        comicId: options.comicId ?? 1,
        userId: options.userId ?? 1,
        createdAt,
        updatedAt: faker.date.between({ from: createdAt, to: new Date() }),
        ...(options.comic && {comic: (options.comic as IncludedComic)})
    }
}