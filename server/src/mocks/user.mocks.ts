import { Roles, type User } from "@/repositories/users.repository.interface.js";
import { faker } from '@faker-js/faker';

export const mockUser = (options: {
    id?: number,
    confirmedEmail?: boolean,
    role?: Roles,
    isActive?: boolean
} = {}): User => {
    const createdAt = faker.date.past();

    return {
        id: options.id ?? 1,
        confirmedEmail: options.confirmedEmail ?? true,
        isActive: options.isActive ?? true,
        role: options.role ?? Roles.USER,
        passwordHash: faker.internet.password(),
        username: faker.internet.username(),
        email: faker.internet.email(),
        createdAt,
        updatedAt: faker.date.between({ from: createdAt, to: new Date() }),
    }
}