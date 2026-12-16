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

    expect(stripeClient.checkout.sessions.create).toHaveBeenCalledWith(expect.objectContaining({
        line_items: expect.arrayContaining([
            expect.objectContaining({
                quantity: 5, 
                price_data: expect.objectContaining({
                    currency: "BRL",
                    unit_amount: 200,
                    product_data: expect.objectContaining({
                        name: "Candy",
                        metadata: expect.objectContaining({
                            id: 1,
                        })
                    })
                })
            }),
            expect.objectContaining({
                quantity: 1, 
                price_data: expect.objectContaining({
                    currency: "BRL",
                    unit_amount: 400,
                    product_data: expect.objectContaining({
                        name: "Chocolate Bar",
                        metadata: expect.objectContaining({
                            id: 2,
                        })
                    })
                })
            })
        ])
    }))

    expect(url).toBe(redirectUrl);
});

it.todo("wraps stripe errors");
it.todo("sends the correct params to stripe");