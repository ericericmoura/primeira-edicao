export type PaymentItem = {
    priceInCents: number,
    quantity: number,
    productName: string,
    productId: number,
}

export interface PaymentService {
    createSession(items: PaymentItem[], customerEmail: string, userId: number): Promise<string>;
}