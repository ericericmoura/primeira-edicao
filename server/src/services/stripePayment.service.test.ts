import { expect, it, vi } from "vitest";
import type { PaymentItem } from "./payment.service.js";
import type Stripe from "stripe";

const StripeMock = vi.fn(class {
    checkout = {
        sessions: {
            create: vi.fn()
        }
    }
})

const stripeClient = new StripeMock();

const paymentService = new StripePaymentService(stripeClient);

it.todo("should return the redirect URL from Stripe", async () => {
    const redirectUrl = "https://checkout.paymentservice.com/c/pay";

    const resolvedValue = {
        url: redirectUrl,
    } as Stripe.Response<Stripe.Checkout.Session>;

    stripeClient.checkout.sessions.create.mockResolvedValueOnce(resolvedValue);

    const items: PaymentItem[] = [
        {priceInCents: 200, productId: 1, productName: "Candy", quantity: 5},
        {priceInCents: 400, productId: 2, productName: "Chocolate Bar", quantity: 1}
    ];
    const customerEmail: string = "test.user@primeiraedicao.com";
    const url = await paymentService.createSession(items, customerEmail);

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

    expect(stripeClient.checkout.sessions.create).toHaveBeenCalledWith(expect.objectContaining({
        customer_email: customerEmail,
        line_items: [
            checkLineItem(1, 200, "Candy", 5),
            checkLineItem(2, 400, "Chocolate Bar", 2),
        ]
    }))

    expect(url).toBe(redirectUrl);
});

it.todo("wraps stripe errors");