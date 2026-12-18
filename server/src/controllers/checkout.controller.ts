import env from "@/config/env.js";
import { CartsInMemoryRepository } from "@/repositories/cartsInMemory.repository.js";
import { UsersInMemoryRepository } from "@/repositories/usersInMemory.repository.js";
import { CheckoutService } from "@/services/checkout.service.js";
import { StripePaymentService } from "@/services/stripePayment.service.js";
import type { Request, Response } from "express";
import { Stripe } from "stripe";

const stripeClient = new Stripe(env.STRIPE_SECRET_KEY);

const checkoutService = new CheckoutService(
    new StripePaymentService(stripeClient),
    new UsersInMemoryRepository(),
    new CartsInMemoryRepository(),
);

export const createCheckoutSession = async (req: Request, res: Response) => {
    const url = await checkoutService.createSession(1);

    res.status(200).json({ message: "success.", redirectUrl: url });
}