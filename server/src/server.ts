import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.status(200).json({message: "Bem vindo a API do Primeira Edição!"});
})

app.listen(3000, () => console.log("App listening on http://localhost:3000"))