import { expect, it, vi } from "vitest";
import type { PaymentItem } from "./payment.service.interface.js";
import type Stripe from "stripe";
import { StripePaymentService } from "./stripePayment.service.js";
import env from "@/config/env.js";

const create = vi.fn();

const stripeClient = {
    checkout: {sessions: {create}}
} as unknown as Stripe;

const paymentService = new StripePaymentService(stripeClient);

it("should return the redirect URL from Stripe", async () => {
    const redirectUrl = "https://checkout.paymentservice.com/c/pay";

    const resolvedValue = {
        url: redirectUrl,
    } as Stripe.Response<Stripe.Checkout.Session>;

    create.mockResolvedValueOnce(resolvedValue);

    const items: PaymentItem[] = [
        {priceInCents: 200, productId: 1, productName: "Candy", quantity: 5},
        {priceInCents: 400, productId: 2, productName: "Chocolate Bar", quantity: 1}
    ];
    const customerEmail: string = "test.user@primeiraedicao.com";
    const buyerId: number = 1;
    const url = await paymentService.createSession(items, customerEmail, buyerId);

    const checkLineItem = (quantity: number, priceInCents: number, name: string, id: number) => (
        expect.objectContaining({
                quantity, 
                price_data: expect.objectContaining({
                    currency: "BRL",
                    unit_amount: priceInCents,
                    product_data: expect.objectContaining({
                        name,
                        metadata: expect.objectContaining({
                            id,
                        })
                    })
                })
            })
    );

    expect(create).toHaveBeenCalledWith(expect.objectContaining({
        success_url: env.CHECKOUT_SUCCESS_URL,
        cancel_url: env.CHECKOUT_CANCEL_URL,
        customer_email: customerEmail,
        client_reference_id: String(buyerId),
        mode: "payment",
        line_items: [
            checkLineItem(5, 200, "Candy", 1),
            checkLineItem(1, 400, "Chocolate Bar", 2),
        ]
    }))

    expect(url).toBe(redirectUrl);
});

it.todo("wraps stripe errors");