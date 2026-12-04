import express from "express";
import env from "./config/env.js";

const app = express();

app.get("/", (req, res) => {
    res.status(200).json({message: "Bem vindo a API do Primeira Edição!"});
})

app.listen(env.PORT, () => console.log("App listening on http://localhost:3000"))