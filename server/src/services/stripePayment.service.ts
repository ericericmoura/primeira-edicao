import type Stripe from "stripe";
import type { PaymentItem, PaymentService } from "./payment.service.js";
import { NotImplementedException } from "@/exceptions/http.exceptions.js";

export class StripePaymentService implements PaymentService {
    constructor(private readonly client: Stripe) {}

    createSession(items: PaymentItem[], customerEmail: string): Promise<string> {
        throw new NotImplementedException();
    }
}