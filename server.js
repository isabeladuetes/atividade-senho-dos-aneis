import express from "express";
import personagens from "./src/data/personagens.js";

const serverPort = 3000;

const app = express();
app.use(express.json());

//Rota principal
app.get("/", (req,res) => {
    res.send("Bem vindo ao servidor do Mundo do Senhor dos Anéis ...");
});

//Roata dos personagens
app.get("/personagens", (req, res) => {
    res.json(personagens);
});

//Criar a rota do GetById
app.get("/personagens/id/:id", (req, res) => {
    let id = req.params.id;
    id = parseInt(id)
    const personagem = personagens.find(p => p.id === id);

    if(personagem) {
        res.status(200).json(personagem);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado!"
        })
    }
});

//Criar a rota do GetByName
app.get("/personagens/nome/:nome", (req, res) => {
    let nome = req.params.nome;
    nome = nome.toLowerCase();

    const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

    if(nomesFiltrados) {
        res.status(200).json(nomesFiltrados);
    } else {
        res.status(404).json({
            mensagem: "Personagem não encontrado!"
        })
    }
});

//Criar a rota do GetByRaça
app.get("/personagens/raca/:raca", (req, res) => {
    let raca = req.params.raca;
    raca = raca.toLowerCase();

    const racaFiltradas = personagens.filter(p => p.raca.toLowerCase().includes(raca));

    if(racaFiltradas && racaFiltradas === "") {
        res.status(200).json(racaFiltradas);
    } else {
        res.status(404).json({
            mensagem: "Raça não encontrada!"
        })
    }
});

//Roata dos personagens vivos
app.get("/personagens/vivos/sim", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true);

    if(personagensVivos) {
        res.status(200).json(personagensVivos);
    } else {
        res.status(404).json({
            mensagem: "Não há personagens vivos!"
         })
    }
});


//Iniciar Servidor
app.listen(serverPort, () => {
    console.log(`⚡ Servidor iniciado em: http://localhost:${serverPort}`);
    console.log(`🏰 Pronto para receber novos personagens!`);
  });
