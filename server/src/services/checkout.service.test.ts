import { describe, expect, it } from 'vitest'
import { mock } from "vitest-mock-extended";

import type { CartsRepository } from '@/repositories/carts.repository.interface.js';
import type { UsersRepository } from '@/repositories/users.repository.interface.js';
import type { PaymentItem, PaymentService } from './payment.service.interface.js';
import { mockUser } from '@/mocks/user.mocks.js';
import { BadRequestException, ConflictException, ForbiddenException } from '@/exceptions/http.exceptions.js';
import { CheckoutService } from './checkout.service.js';
import { mockCart } from '@/mocks/cart.mocks.js';
import { mockComic } from '@/mocks/comic.mocks.js';
import { decimalToCents } from '@/utils/decimalToCents.js';
import type { ComicsRepository } from '@/repositories/comics.repository.interface.js';

const usersRepository  = mock<UsersRepository>();
const cartsRepository  = mock<CartsRepository>();
const comicsRepository = mock<ComicsRepository>();

const paymentService  = mock<PaymentService>();
const checkoutService = new CheckoutService(
    paymentService,
    usersRepository,
    cartsRepository,
);

const BUYER_ID = 1;

describe("create checkout session", () => {
    it("rejects with 403 if user's e-mail is not confirmed", async () => {        
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: false}));

        await expect(checkoutService.createSession(BUYER_ID)).rejects.toThrow(ForbiddenException);
    });

    it("rejects for an empty cart with 400", async () => {
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: true }));
        cartsRepository.getAll.mockResolvedValueOnce([]);

        await expect(checkoutService.createSession(BUYER_ID)).rejects.toThrow(BadRequestException);
        expect(cartsRepository.getAll).toHaveBeenCalledWith(expect.objectContaining({userId: BUYER_ID}));
    });

    it("rejects for an inactive product in the cart with 400", async () => {
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: true }));
        cartsRepository.getAll.mockResolvedValueOnce([
            mockCart({
                comic: mockComic()
            }),
            mockCart({
                comic: mockComic()
            }),
            mockCart({
                comic: mockComic({isActive: false})
            })
        ]);
        
        await expect(checkoutService.createSession(BUYER_ID)).rejects.toThrow(BadRequestException);
        expect(cartsRepository.getAll).toHaveBeenCalledWith(expect.objectContaining({ userId: BUYER_ID, include: {comic: true} }));
    });

    it("rejects for an product in the cart with insufficient stock with 409", async () => {
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: true }));
        cartsRepository.getAll.mockResolvedValueOnce([
            mockCart({
                comic: mockComic()
            }),
            mockCart({
                amount: 10,
                comic: mockComic({stock: 7})
            }),
        ]);

        await expect(checkoutService.createSession(BUYER_ID)).rejects.toThrow(ConflictException);
        expect(cartsRepository.getAll).toHaveBeenCalledWith(expect.objectContaining({ userId: BUYER_ID, include: { comic: true } }));
    });

    it("rejects for an inactive user with 403", async () => {
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: true, isActive: false }));

        await expect(checkoutService.createSession(BUYER_ID)).rejects.toThrow(ForbiddenException);
    });



    it("returns the redirect URL with 200", async () => {
        const customerEmail = "test.user@gmail.com";
        usersRepository.getById.mockResolvedValueOnce(mockUser({ id: BUYER_ID, confirmedEmail: true, email: customerEmail}));

        const products = [
            mockCart({
                comic: mockComic()
            }),
            mockCart({
                comic: mockComic()
            }),
            mockCart({
                comic: mockComic()
            }),
        ];

        cartsRepository.getAll.mockResolvedValueOnce(products);

        const redirectUrl = "https://checkout.paymentservice.com/c/pay";
        paymentService.createSession.mockResolvedValueOnce(redirectUrl);

        const url: string = await checkoutService.createSession(BUYER_ID);
        
        expect(paymentService.createSession).toHaveBeenCalled();
        expect(url).toBe(redirectUrl);

        let paymentProducts: PaymentItem[] = products.map(p => ({
            priceInCents: decimalToCents(p.comic!.price),
            quantity: p.amount,
            productName: p.comic!.name,
            productId: p.comicId,
        }));

        const [items, costumerEmail] = paymentService.createSession.mock.calls[0];
        expect(items).toBeDefined();
        expect(costumerEmail).toBeDefined();

        expect(costumerEmail).toBe(customerEmail);
        expect(items).toEqual(paymentProducts);
    });
})

describe("finish checkout", () => {
    it.todo("rejects invalid userId", async () => {
        usersRepository.getById.mockRejectedValue("Not found!");
        
        const userId = 1;
        const stripeSessionId = 0;

        await expect(checkoutService.finishCheckout(stripeSessionId, userId)).rejects.toThrow(BadRequestException);
    });

    it.todo("updates comics stock");    
    it.todo("removes purchased items from the cart");
    it.todo("updates order history");
    it.todo("rejects empty cart");
    it.todo("rejects non existent product");
})