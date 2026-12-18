import { Roles, type User, type UsersRepository } from "@/repositories/users.repository.interface.js";
import { faker } from '@faker-js/faker';
import { mock } from "vitest-mock-extended";

export const usersRepository = mock<UsersRepository>();

export const mockUser = (options: {
    id?: number,
    confirmedEmail?: boolean,
    email?: string,
    role?: Roles,
    isActive?: boolean,
} = {}): User => {
    const createdAt = faker.date.past();

    return {
        id: options.id ?? 1,
        confirmedEmail: options.confirmedEmail ?? true,
        isActive: options.isActive ?? true,
        role: options.role ?? Roles.USER,
        passwordHash: faker.internet.password(),
        username: faker.internet.username(),
        email: options.email ?? faker.internet.email(),
        createdAt,
        updatedAt: faker.date.between({ from: createdAt, to: new Date() }),
    }
}