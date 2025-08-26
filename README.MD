# 🚀 API de Fórmula 1 com Node.js e Fastify

Este projeto é uma API simples construída com **Node.js** e **Fastify**, que disponibiliza informações sobre **equipes** e **pilotos de Fórmula 1**.  

---

## 📋 Funcionalidades

- Listar todas as equipes (`/teams`)
- Listar todos os pilotos (`/drivers`)
- Buscar um piloto específico pelo seu `id` (`/drivers/:id`)

---

## 🛠️ Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)  
- [Fastify](https://fastify.dev/)  
- [@fastify/cors](https://github.com/fastify/fastify-cors)  

---

## 📂 Estrutura do Projeto

├── src
│ ├── index.ts (ou server.ts)
│
├── package.json
├── tsconfig.json
├── README.md

## ⚙️ Instalação e Execução

1. Clone o repositório:

   ```bash
   git clone https://github.com/seu-usuario/nome-do-repositorio.git


2. Acesse a pasta do projeto:

    ```bash
    cd nome-do-repositorio

3. Instale as dependências:

    ```bash
    npm install


4. Executar em desenvolvimento: 

    ```bash
    npm run start:dev
    
5. Acesse no navegador ou via API client: 

    ```bash
    http://localhost:3333

6. Executar em produção (build + run):

    ```bash
    npm run start:dist

## 📄 Scripts Disponíveis

No package.json estão configurados os seguintes scripts:

- start:dev → Inicia o servidor com tsx usando variáveis do .env

- start:watch → Inicia o servidor em watch mode, reiniciando automaticamente

- dist → Faz o build do projeto com tsup

- start:dist → Faz o build e roda os arquivos gerados em produção