import { createCheckoutSession } from "@/controllers/checkout.controller.js";
import express from "express"

const route = express.Router();

route.
    get("/create", createCheckoutSession)

export default route;