import type { IncludedComic } from "./comics.repository.interface.js";

export type CartQueryOptions = {
    userId: number,
    include?: { comic: boolean },
}

export type Cart = {
    id       : number,
    userId   : number,
    comicId  : number,
    amount   : number,
    updatedAt: Date,
    createdAt: Date,
    comic?: IncludedComic,
}

export interface CartsRepository { 
    getAll(options: CartQueryOptions): Promise<Cart[]>
}