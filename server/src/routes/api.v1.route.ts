import express from "express"

import checkoutRoute from "./checkout.route.js"

const router = express.Router();

router.use("/checkout", checkoutRoute);

export default router;