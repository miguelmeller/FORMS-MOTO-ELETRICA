//import
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from "node:url";
import { randomUUID } from 'node:crypto';

//Configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, "..", "BD", "tabela_leads.json");
const caminhoDadosManutencao = path.join(__dirname, "..", "BD", "tabela_manutencao.json");

//logicas
//Lista todos
export async function listarTodos(params) {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(conteudo);
}

//SalvarTodos
export async function salvarTodos(cadastros) {
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');
}

//Manipular os leds
export async function manipuladorLeads(dados){
    const leads = await listarTodos();
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email
    };

    leads.push(lead);
    await salvarTodos(leads);
    return lead;
}

//Manipula as manutenções
export async function manipuladorManutencao(dados){
    const conteudo = await fs.readFile(caminhoDadosManutencao, 'utf-8');
    const manutencoes = JSON.parse(conteudo);
    const manutencao = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        modelo: dados.modelo,
        tipo_manutencao: dados.tipo_manutencao,
        data_entrada: dados.data_entrada,
        descricao: dados.descricao
    };

    manutencoes.push(manutencao);
    await fs.writeFile(caminhoDadosManutencao, JSON.stringify(manutencoes, null, 2), 'utf-8');
    return manutencao;
}
//funções auxiliares