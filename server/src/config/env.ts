import dotenv from "dotenv"
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().positive().int().default(3000),
    CHECKOUT_SUCCESS_URL: z.url(),
    CHECKOUT_CANCEL_URL: z.url(),
    STRIPE_SECRET_KEY: z.string(),
    NODE_ENV: z.enum(["DEVELOPMENT", "PRODUCTION"]).default("DEVELOPMENT"),
})

const parseResult = envSchema.safeParse(process.env);

if (!parseResult.success) {
    console.error(z.flattenError(parseResult.error));
    process.exit(1);
}

const env = parseResult.data;

export default env;