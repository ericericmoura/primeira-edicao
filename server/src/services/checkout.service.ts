import type { UsersRepository } from "@/repositories/users.repository.interface.js";
import type { PaymentService } from "./payment.service.js";
import type { CartsRepository } from "@/repositories/carts.repository.interface.js";
import type { ComicsRepository } from "@/repositories/comics.repository.interface.js";

export class CheckoutService {
    constructor(
        private readonly paymentService  : PaymentService,
        private readonly usersRepository : UsersRepository,
        private readonly cartsRepository : CartsRepository,
        private readonly comicsRepository: ComicsRepository,
    ) {}

    async createSession(userId: number): Promise<string> {
        return "";
    }
}