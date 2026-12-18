import type { UsersRepository } from "@/repositories/users.repository.interface.js";
import type { PaymentItem, PaymentService } from "./payment.service.interface.js";
import type { CartsRepository } from "@/repositories/carts.repository.interface.js";
import { BadRequestException, ConflictException, ForbiddenException } from "@/exceptions/http.exceptions.js";
import { decimalToCents } from "@/utils/decimalToCents.js";

export class CheckoutService {
    constructor(
        private readonly paymentService  : PaymentService,
        private readonly usersRepository : UsersRepository,
        private readonly cartsRepository : CartsRepository,
    ) {}

    async createSession(userId: number): Promise<string> {
        const user = await this.usersRepository.getById(userId);        
        if (!user.confirmedEmail || !user.isActive) {
            throw new ForbiddenException("user e-mail not confirmed.");
        }
        const carts = await this.cartsRepository.getAll({ userId, include: {comic: true} });
        if (carts.length === 0) {
            throw new BadRequestException("can't create checkout session with an empty cart.");
        }
        let items: PaymentItem[] = [];
        for (const cart of carts) {
            if (!cart.comic || !cart.comic.isActive) {
                throw new BadRequestException("one or more comics on your cart are no longer available.");
            }
            if (cart.amount > cart.comic.stock) {
                throw new ConflictException("one or more comics on your cart are low on stock.");
            }
            items.push({
                priceInCents: decimalToCents(cart.comic.price),
                productId   : cart.comicId,
                productName : cart.comic.name,
                quantity    : cart.amount,                
            })
        }        
        return await this.paymentService.createSession(items, user.email);
    }

    async finishCheckout(checkoutSessionId: number, userId: number): Promise<void | null> {
        const user = await this.usersRepository.getById(userId);
        if (user === null) {
            throw new BadRequestException("invalid id, user not found.");
        }
    }
}