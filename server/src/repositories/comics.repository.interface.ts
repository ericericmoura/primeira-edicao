export type Comic = {
    id       : number,
    name     : string,
    price    : number,
    stock    : number,
    isActive : boolean,
    updatedAt: Date,
    createdAt: Date,
}

export type IncludedComic  = Pick<Comic, "name" | "price" | "stock" | "isActive">
export type ComicForUpdate = Partial<IncludedComic> | {decrementStock?: number};

export interface ComicsRepository { 
    update(body: ComicForUpdate): Promise<void>;
}