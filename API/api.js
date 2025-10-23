//GET - pegar info
//POST - criar info
//PUT / PATCH - alterar info já existente
//DELETE - apagar info

//JSON - JavaScript Object Notation

import express from "express"; //importando a função express

const app = express(); //associando a função express á uma variável
const PORT = 3000; //declarando a porta
const objResponse = {name: "Ary", type: "Estudo de API"}

app.get('/', (req, res) => {
    res.json(objResponse);
})

app.listen(PORT, () => console.log(`O servidor está rodando na porta ${PORT}`)); //função para callback