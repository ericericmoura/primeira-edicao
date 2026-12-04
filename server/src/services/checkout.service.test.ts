import { it } from 'vitest'
import { mock } from "vitest-mock-extended";

const userRepository   = mock<UserRepository  >();
const cartsRepository  = mock<CartsRepository >();
const comicsRepository = mock<ComicsRepository>();

const paymentService  = mock<PaymentService>();
const checkoutService = new CheckoutService(
    paymentService, 
    userRepository, 
    cartsRepository, 
    comicsRepository
);

it.todo("rejects with 403 if user's e-mail is not confirmed");
it.todo("returns the redirect URL with 200");
it.todo("rejects for an empty cart with 400");
it.todo("rejects for an inactive product in the cart with 400");
it.todo("rejects for an inactive user with 403");