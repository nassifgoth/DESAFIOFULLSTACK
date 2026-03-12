# Desafio Fullstack 
# Gerenciador de Tarefas Fullstack (Node + React)

## Descrição Geral
Este é um projeto completo de gerenciamento de tarefas desenvolvido para fornecer um sistema seguro de **Cadastro, Autenticação e Gestão de Tarefas (CRUD)**.
A aplicação foi construída visando uma arquitetura escalável utilizando Node.js no backend com React e TailwindCSS no frontend, garantindo segurança (JWT/Hashing), validação robusta de inputs e uma interface moderna e responsiva.

## Tecnologias Utilizadas
### Backend
- **Node.js** & **Express**
- **Prisma ORM** (Banco de Dados **SQLite**)
- **JWT (JSON Web Token)** (Para autenticação)
- **Bcryptjs** (Hash Seguro de senhas)
- **Zod** (Validação nativa de inputs no servidor)
- **Cors** & **Dotenv**

### Frontend
- **React (Vite)**
- **React Router Dom** (Para proteção e controle de rotas)
- **Tailwind CSS (v4)** (Estilização responsiva e moderna)
- **Axios** (Integração e consumo da API backend)
- **Lucide-React** (Para a iconografia)

---

## Estrutura de Pastas e Arquivos

### Backend (`/backend`)
```text
/backend
├── prisma/
│   ├── schema.prisma   # Define a modelagem do SQLite e conexão
├── src/
│   ├── middleware/
│   │   └── auth.js     # Middleware que verifica e impede acessos sem token JWT
│   ├── routes/
│   │   ├── auth.js     # Rotas de acesso (/login e /cadastro) validando via Zod+Bcrypt
│   │   └── tarefas.js  # Endpoints protegidos do CRUD das Tarefas apenas do usuário
│   ├── utils/
│   │   └── prisma.js   # Arquivo Singleton para usar a mesma conexão com banco
│   ├── app.js          # Configuração dos Cors e inicialização da api express
│   └── server.js       # Inicializador do back-end (porta padrão 3001)
```

### Frontend (`/frontend`)
```text
/frontend
├── src/
│   ├── pages/
│   │   ├── Cadastro.jsx  # Tela e lógica de registro
│   │   ├── Login.jsx     # Tela e lógica de login + Gravação de Token
│   │   └── Dashboard.jsx # Contexto principal, visualização, inserção e deleção das tarefas
│   ├── App.jsx           # Provedor do Router e segurança visual de Componente de RotaPrivada
│   ├── index.css         # Importações do CSS base Global + Tailwind V4 root
│   └── main.jsx          # Componente raiz do React
```

##  Modelagem do Banco de Dados (SQLite + Prisma)

### Tabela: `Usuario`
Todos os usuários possuem sua chave de identificação única e guardam sua senha hasheada com salt no banco de dados.

| Coluna | Tipo | Restrições | Descrição |
|--------|-------|---------|------------|
| `id` | String | PK, UUID, Unique | ID gerado automaticamente (UUID) |
| `nome` | String | | Nome de exibição |
| `email` | String | Unique | Login de e-mail (impossível cadastrar redundância) |
| `senha` | String | | Senha segura armazenada com `$bcrypt` hash |
| `criadoEm` | DateTime | | Registro de data |

### Tabela: `Tarefa`
Modelo que cria o relacionamento forte das tarefas a um respectivo usuário.

| Coluna | Tipo | Restrições | Descrição |
|--------|-------|---------|------------|
| `id` | String | PK, UUID, Unique | ID gerado automaticamente |
| `titulo` | String | | Título da tarefa a fazer |
| `descricao`| String | Opcional | Descrição auxiliar se necessário |
| `status` | String | Default: `pendente` | Alterna entre "pendente" e "concluída" |
| `usuarioId`| String | Foreing Key (FK) | Relaciona e protege quem visualiza as tarefas cadastradas |

**Relacionamento Escalar:**
A tabela `Tarefa` está ligada 1:N com `Usuario`. Se a conta de usuário for removida do sistema, a chave estrangeira sofre acionamento `Cascade` no banco destruindo por segurança o rastro das tarefas.

## Segurança Aplicada

- **Hash de Senhas:** Nenhuma senha crua é enviada e processada pelo banco, utilizamos a biblioteca `Bcrypt.js` com factor base (10 rounds de salt).
- **Proteção a injeção / Validações:** Tudo que entra e atravessa o servidor pelo body do Request json é testado pela biblioteca de schemas `ZOD` impedindo SQL Injections, campos vazios e garantindo tipos.
- **Autorização Robusta (JWT):** As rotas de criação/listar/excluir tarefas são ocultas por um Custom Middleware do Express. As tarefas mostradas no Banco de Dados filtram nativamente no Backend o ID do usuário (vindo escondido pelo Token). Isso garante que um logado **nunca** veja ou delete tarefas dos outros.
- **Tratamento de Erros:** Exibe com clareza na API e de forma coberta via `try catch` respostas HTTP coerentes como *401 Unauthorized*, *404 Not Found* ou *400 Bad Request*.

## Funcionalidades Premium (Extras)
- **Filtro de Status Simultâneo:** O Dashboard avalia em tempo real, pelo React State, abas para mostrar apenas tarefas Pendentes, Concluídas ou Todas.
- **Barra de Pesquisa de Tarefas:** Input interativo com ícone dinâmico que filtra a lista instantaneamente pelo título digitado, impedindo a perda visual de tarefas importantes.

## Como Instalar e Rodar o Projeto

### Rodando o Backend (API)
1. Navegue para a pasta do back-end:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. O projeto utiliza SQLite na raiz e já está perfeitamente linkado pelo ORM através da sua URL `dev.db`.
   Gere os schemas e ligue o servidor de desenvolvimento:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run dev
   ```

A API estará rodando livremente em `http://localhost:3001`!

### Rodando o Frontend (Aplicaçção Visível)
O sistema deve testar simultaneamente ao Backend ativo.

1. Navegue para a pasta Frontend em um outro terminal:
   ```bash
   cd frontend
   ```
2. Instale as dependências globais via Npm:
   ```bash
   npm install
   ```
3. Rode em ambiente de Host local o Vite para processamento:
   ```bash
   npm run dev
   ```
   **Abra em seu navegador a indicação (em geral `http://localhost:5173`) para usar o serviço online.**