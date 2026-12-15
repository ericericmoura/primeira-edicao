import { NotImplementedException } from "@/exceptions/http.exceptions.js";

export type PaymentItem = {
    priceInCents: number,
    quantity: number,
    productName: string,
    productId: number,
}

export class PaymentService {
    createSession(items: PaymentItem[]): Promise<string> {
        throw new NotImplementedException();
    }
}