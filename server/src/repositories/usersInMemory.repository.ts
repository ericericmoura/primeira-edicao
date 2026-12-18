import { mockUser } from "@/mocks/user.mocks.js";
import type { User, UsersRepository } from "./users.repository.interface.js";

export class UsersInMemoryRepository implements UsersRepository {    
    async getById(id: number): Promise<User> {
        return mockUser({id: 1});
    }
}