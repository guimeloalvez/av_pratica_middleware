# Backend — Joguinhos + middleware de autenticação

Backend baseado na estrutura do projeto `joguinhos-main`, incorporando o middleware
`ensureAuth` de `galves-petcare-lp-main`.

## Tecnologias
- Node.js + TypeScript
- Express
- Knex
- PostgreSQL (`pg`)
- JWT (`jsonwebtoken`)

## Instalação
```bash
npm install
```

## Configuração do PostgreSQL
Preencha manualmente `src/database/knex.ts` com os dados do seu PostgreSQL.
O objeto `connection` foi deixado sem valores intencionalmente.

O arquivo `.env.example` contém somente os nomes das variáveis, sem credenciais.
Se preferir usar variáveis de ambiente, copie-o para `.env` e preencha os valores;
nesse caso, ajuste também `connection` em `src/database/knex.ts` para ler `process.env`.

## Executar
```bash
npm run dev
```

A API inicia na porta 3000, conforme o projeto de exemplo.

## Rotas
- `GET /jogos` — lista os jogos
- `POST /jogos` — cadastra um jogo

As rotas de `/jogos` estão protegidas por `ensureAuth` e exigem:
`Authorization: Bearer <token>`.

## Middleware
O middleware está em `src/middleware/authmiddleware.ts`. Ele valida o JWT usando
`process.env.JWT_SECRET` e disponibiliza o payload em `request.user`.

**Importante:** este projeto inclui somente a validação do token, não inclui rota
de login nem geração de JWT. Você deverá integrar o emissor de tokens do seu sistema.
O payload esperado pelo middleware segue o exemplo Galves:
`id_func`, `nome` e `email`.
