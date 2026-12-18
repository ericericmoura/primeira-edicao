import express from "express";
import env from "./config/env.js";

const app = express();

app.get("/", (req, res) => {
    res.status(200).json({message: "Bem vindo a API do Primeira Edição!"});
})

import apiV1Route from "@/routes/api.v1.route.js"
import { globalErrorHandler } from "./middleware/globalErrorHandler.middleware.js";

app.use("/api/v1", apiV1Route)
app.use(globalErrorHandler);

app.listen(env.PORT, () => console.log("App listening on http://localhost:3000"))