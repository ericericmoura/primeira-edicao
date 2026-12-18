import type Stripe from "stripe";
import type { PaymentItem, PaymentService } from "./payment.service.interface.js";
import env from "@/config/env.js";
import type { UsersRepository } from "@/repositories/users.repository.interface.js";
import { BadRequestException, ForbiddenException } from "@/exceptions/http.exceptions.js";

export class StripePaymentService implements PaymentService {
    constructor(
        private readonly client: Stripe,
        private readonly usersRepository: UsersRepository
    ) {}

    async createSession(items: PaymentItem[], customerEmail: string, userId: number): Promise<string> {
        const {url} = await this.client.checkout.sessions.create({
            success_url: env.CHECKOUT_SUCCESS_URL,
            cancel_url: env.CHECKOUT_CANCEL_URL,
            customer_email: customerEmail,
            mode: "payment",
            client_reference_id: String(userId),
            line_items: items.map(i => ({
                quantity: i.quantity,
                price_data: {
                    currency: "BRL",
                    unit_amount: i.priceInCents,
                    product_data: {
                        name: i.productName,
                        metadata: {
                            id: i.productId,
                        }
                    }
                }
            }))
        })
        if (url === null) {
            throw new Error("unknown error when creating checkout session");
        }
        return url;
    }

    async finishCheckout(stripeEvent: Stripe.Event, userId: number): Promise<void> {
        const user = await this.usersRepository.getById(userId);
        if (user === null) {
            throw new BadRequestException("invalid id, user not found.");
        }
        if (stripeEvent.type !== "checkout.session.async_payment_succeeded" && 
            stripeEvent.type !== "checkout.session.completed"
        ) {
            throw new ForbiddenException("invalid stripe event type.");
        }
        const session = stripeEvent.data.object;
        if (session.payment_status === "unpaid") {
            throw new ForbiddenException("unpaid products.");
        }
        const lineItems = await this.client.checkout.sessions.listLineItems(session.id)
        if (lineItems.data.length === 0) {
            throw new BadRequestException("no products provided.");
        }
    }
}