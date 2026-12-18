import { mockCart } from "@/mocks/cart.mocks.js";
import type { Cart, CartQueryOptions, CartsRepository } from "./carts.repository.interface.js";
import { mockComic } from "@/mocks/comic.mocks.js";

export class CartsInMemoryRepository implements CartsRepository {
    async getAll(options: CartQueryOptions): Promise<Cart[]> {
        return [
            mockCart({ userId: 1, id: 1, comicId: 1, comic: mockComic({price: 200, name: "Superman"})}),
            mockCart({ userId: 1, id: 2, comicId: 2, comic: mockComic({ price: 1800, name: "Blackest Night - Omnibus" }) }),
            mockCart({ userId: 1, id: 3, comicId: 3, comic: mockComic({ price: 100, name: "Shazam!" }) }),
        ]
    }
}