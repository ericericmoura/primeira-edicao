export type CartQueryOptions = {
    userId: number,
}

export type Cart = {
    id       : number,
    userId   : number,
    comicId  : number,
    amount   : number,
    updatedAt: Date,
    createdAt: Date,
}

export interface CartsRepository { 
    getAll(options: CartQueryOptions): Promise<Cart[]>
}