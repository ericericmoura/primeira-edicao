export type Comic = {
    id       : number,
    name     : string,
    price    : number,
    stock    : number,
    isActive : boolean,
    updatedAt: Date,
    createdAt: Date,
}

export type IncludedComic = Pick<Comic, "name" | "price" | "stock" | "isActive">

export interface ComicsRepository { }