# Character Archive

**Suas criações. Seus mundos. Suas histórias.**

O Character Archive é uma plataforma para criar, organizar e compartilhar personagens, universos fictícios e histórias. O projeto está sendo desenvolvido como uma aplicação web multilíngue, com áreas independentes para cada tipo de criação.

## Funcionalidades implementadas nesta etapa

- Cadastro de conta com validação de e-mail e senha.
- Login e sessão protegida por cookie HTTP-only.
- Painel pessoal com resumo das criações.
- Painel administrativo privado, liberado somente para usuários com a função `ADMIN`, com indicadores e listagens recentes de usuários, personagens e universos.
- Criação e listagem de personagens.
- Campos de identidade, aparência, personalidade, habilidades e história.
- Criação e listagem de universos.
- Criação e listagem de histórias, com resumo, texto e link externo opcional.
- Campos para ambientação, geografia, culturas, facções, regras e cronologia.
- Associação de personagem a um universo criado pelo próprio usuário.
- Visibilidade privada, pública e não listada.
- Páginas de detalhes com controle de acesso.
- Exclusão de personagens, universos e histórias pelo próprio criador, sempre com confirmação.
- Exclusão de um universo preserva os personagens associados e remove apenas os vínculos.
- Moderação administrativa de personagens, universos e histórias de qualquer usuário, com motivo opcional e registro de auditoria.
- Biblioteca pública conectada ao PostgreSQL, com catálogo de personagens, universos e histórias publicados, busca textual, filtro por categoria e paginação.
- Conteúdos privados e não listados são excluídos do catálogo público.

## Estúdio de Histórias

O Character Archive não possui IA integrada. O Estúdio organiza e exporta informações selecionadas para que o usuário as copie ou baixe e utilize na ferramenta de IA de sua preferência.

## Tecnologias

- Next.js 16, React e TypeScript
- PostgreSQL gerenciado
- Prisma ORM 7 e adaptador PostgreSQL
- bcryptjs para hash de senhas
- jose para assinatura e verificação das sessões
- Tailwind CSS e CSS próprio

## Configuração local

Requisitos: Node.js 20.19 ou superior e npm.

1. Clone o repositório:

   ```bash
   git clone https://github.com/Arthur123esj/Character-Archive.git
   cd Character-Archive
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie seu arquivo local de variáveis:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Configure no arquivo `.env`:
   - `DATABASE_URL`: conexão PostgreSQL com pool para a aplicação.
   - `DIRECT_URL`: conexão direta para migrações.
   - `AUTH_SECRET`: segredo aleatório com pelo menos 32 caracteres.
   - A permissão administrativa é armazenada no campo `User.role` do PostgreSQL. Novas contas começam como `USER`.

   Para gerar o segredo no PowerShell:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

5. Gere o Prisma Client e crie as tabelas:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

6. Para promover sua conta já cadastrada a administradora, aplique as migrações e abra o Prisma Studio:

   ```bash
   npm run db:studio
   ```

   Na tabela `User`, localize sua conta pelo e-mail e altere somente o campo `role` de `USER` para `ADMIN`. Salve a alteração. Não altere o campo `passwordHash`.

7. Inicie o site:

   ```bash
   npm run dev
   ```

8. Acesse http://localhost:3000.

## Banco de dados gerenciado

O projeto está preparado para PostgreSQL gerenciado, com conexão agrupada para a aplicação e conexão direta para migrações. Prisma Postgres é a opção documentada no fluxo Vercel/Prisma; também é possível usar outro provedor PostgreSQL compatível, ajustando as duas URLs.

**Nunca envie seu arquivo `.env` ao GitHub.** Ele está no `.gitignore`; compartilhe apenas o modelo `.env.example`, sem senhas ou tokens.

## Estado do projeto

Cadastro, autenticação, personagens, universos, histórias, exclusão própria e moderação administrativa estão implementados no código. Para funcionar com persistência, é necessário conectar o banco PostgreSQL e aplicar todas as migrações pendentes com `npm run db:migrate`. Recursos avançados como edição completa, colaboração, comentários, upload de imagens e traduções da interface serão desenvolvidos em etapas posteriores.
