//imports
import express, { urlencoded } from "express";
import {fileURLToPath} from "node:url";
import {manipuladorLeads, manipuladorManutencao} from "./manipulador/manipulador.js";


//Comfigurações do servidor
export const app = express();
app.use(express.json());

//Coisa nova - fazer o backend ver o front
//Caminho absoluto da pasta front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

//serve arquvios estáticos da pasta frontend, como HTML, CSS e JS.
app.use(express.static(pastaFront));

app.use(express.urlencoded({extended: true}));


//rotas
//1- Bem vindo - LP
app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
});

//2 - Post do leads
app.post("/inscrever", async (req, res) => {
    try{
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({mensagem: "Cadastro realizado com sucesso!"});

    }catch(error){
        //Para o cliente
        res.status(400).json({erro: error.message});

        //Para o desenvolvedor
        console.log("Erro", error);
    }
});

//2 - Post do formulário de manutenção
app.post("/manutencao", async (req, res) =>{
    try{
        const manutencao = await manipuladorManutencao(req.body);
        res.status(201).json({mensagem: "Entrada de manutenção realizada com sucesso!"});
    }

    catch(error){
        //Para o cliente
        res.status(400).json({erro: error.message});

        //Para o desenvolvedor
        console.log("Erro", error);
    }
});

//funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});