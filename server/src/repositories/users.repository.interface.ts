export enum Roles {
    USER,
    ADMIN,
}

export type User = {
    id            : number,    
    username      : string,
    email         : string,
    passwordHash  : string,
    confirmedEmail: boolean,
    role          : Roles,
    isActive      : boolean,
    updatedAt     : Date,
    createdAt     : Date,
}

export interface UsersRepository {
    getById(id: number): Promise<User | null>;
}