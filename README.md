# Catálogo de Livros - Biblioteca da Turma

## Integrantes
- **Flávio Figueiredo Bentes** — Matrícula: 2024013634
- **Adriana de Sousa Viana** — Matrícula: 2024006540
- **Gláucia Naiere da Silva dos Santos** — Matrícula: 2023007525

## Tema
Sistema de gerenciamento de acervo de livros da turma, permitindo consultar, filtrar, cadastrar, editar e remover livros através de uma API própria.

## Banco de Dados Escolhido e Justificativa
O banco escolhido foi o **SQLite** integrado ao back-end em Node.js com a biblioteca `sqlite3`.

- **Por que serve ao problema:** Os registros de livros seguem um formato estruturado e fixo (`id`, `titulo`, `autor`, `ano`, `categoria` e `status`). O SQLite armazena tudo em um arquivo local (`banco/dados.db`) sem precisar instalar ou configurar um servidor de banco separado, garantindo que o projeto rode facilmente em qualquer máquina.
- **Modelagem:** Uma tabela `livros` com chave primária `id` autoincrementada, campos de texto obrigatórios (`titulo`, `autor`, `categoria`, `status`) e um campo numérico (`ano`).
- **Limitações percebidas:** Como o SQLite grava em um único arquivo local, ele não é indicado para sistemas com muitos usuários gravando dados ao mesmo tempo, diferente do PostgreSQL ou MySQL.

## Passo a Passo para Executar

1. **Instalar as dependências** (na pasta raiz do projeto):
   npm install

2. **Criar o banco e rodar o servidor:**
   npm start
   (Ao iniciar, o servidor executa automaticamente o arquivo `banco/schema.sql`, criando o banco `banco/dados.db` e inserindo os 10 livros iniciais.)

3. **Abrir a página web:**
   Abra o navegador e acesse:
   http://localhost:3000

## Rotas da API
- `GET /api/livros` — Lista todos os livros (aceita `?busca=termo` para filtrar).
- `GET /api/livros/:id` — Retorna os detalhes de um livro pelo ID.
- `POST /api/livros` — Cadastra um novo livro no banco.
- `PUT /api/livros/:id` — Atualiza os dados de um livro existente.
- `DELETE /api/livros/:id` — Exclui um livro pelo ID.

## Uso de IA e Referências
- Documentação oficial do Express.js e do driver `sqlite3` para Node.js.
- Ferramenta de IA utilizada como apoio para revisão da estrutura das rotas, tratamento de erros no servidor e organização do código JavaScript com `fetch`.
-