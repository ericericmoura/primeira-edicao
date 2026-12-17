import type Stripe from "stripe";
import type { PaymentItem, PaymentService } from "./payment.service.js";
import { NotImplementedException } from "@/exceptions/http.exceptions.js";
import env from "@/config/env.js";

export class StripePaymentService implements PaymentService {
    constructor(private readonly client: Stripe) {}

    async createSession(items: PaymentItem[], customerEmail: string): Promise<string> {
        const {url} = await this.client.checkout.sessions.create({
            success_url: env.CHECKOUT_SUCCESS_URL,
            cancel_url: env.CHECKOUT_CANCEL_URL,
            customer_email: customerEmail,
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
}