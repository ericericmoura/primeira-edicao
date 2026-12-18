import { describe, expect, it, vi } from "vitest";
import type { PaymentItem } from "./payment.service.interface.js";
import type Stripe from "stripe";
import { StripePaymentService } from "./stripePayment.service.js";
import env from "@/config/env.js";
import { mockUser, usersRepository } from "@/mocks/user.mocks.js";
import { BadRequestException, ForbiddenException } from "@/exceptions/http.exceptions.js";

const create = vi.fn();
const listLineItems = vi.fn();

const stripeClient = {
    checkout: {sessions: {
        create,
        listLineItems,
    }}
} as unknown as Stripe;

const paymentService  = new StripePaymentService(stripeClient, usersRepository);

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

describe("finish checkout", () => {
    it("rejects invalid userId", async () => {
        const userId    = 1;
        usersRepository.getById.mockResolvedValue(null);
        const event = {

        } as Stripe.Event;

        await expect(paymentService.finishCheckout(event, userId)).rejects.toThrow(BadRequestException);
    });
    
    it("rejects invalid stripe event type", async () => {
        const userId = 1;
        usersRepository.getById.mockResolvedValue(mockUser({id: userId}));
        const event = {
            type: "checkout.session.expired"
        } as Stripe.Event;

        await expect(paymentService.finishCheckout(event, userId)).rejects.toThrow(ForbiddenException);
    });

    it("rejects empty cart", async () => {
        const userId = 1;        
        usersRepository.getById.mockResolvedValue(mockUser({ id: userId }));
        const event = {
            type: "checkout.session.completed",
            data: {
                object: {
                    payment_status: "paid"
                }
            } 
        } as Stripe.Event;

        listLineItems.mockResolvedValueOnce({
            data: [],            
        })

        await expect(paymentService.finishCheckout(event, userId)).rejects.toThrow(BadRequestException);
    });

    it("rejects unpaid products", async () => {
        const userId = 1;
        usersRepository.getById.mockResolvedValue(mockUser({ id: userId }));
        const event = {
            type: "checkout.session.completed",
            data: {
                object: {
                    payment_status: "unpaid"
                }
            }
        } as Stripe.Event;

        await expect(paymentService.finishCheckout(event, userId)).rejects.toThrow(ForbiddenException);
    });

    it.todo("rejects non existent product");
    it.todo("removes purchased items from the cart");
    it.todo("updates order history");
    it.todo("updates comics stock");
})