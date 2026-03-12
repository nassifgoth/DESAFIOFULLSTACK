# Desafio Fullstack 


## Usuário de Teste (Validação)

Para validar a aplicação sem precisar criar uma nova conta, utilize as credenciais abaixo:

- **E-mail**: `teste@teste.com`
- **Senha**: `123456`

> [!TIP]
> Caso o banco esteja novo, use o botão **"Quero me cadastrar"** para criar seu primeiro acesso!


## Tecnologias Utilizadas

- **Backend**: Node.js, Express, Prisma (ORM), SQLite, JWT, Bcrypt.
- **Frontend**: HTML5, CSS3, JavaScript Vanilla.
- **Infraestrutura**: Docker & Docker Compose.


## Arquitetura do Projeto

O projeto segue um padrão modular para facilitar a manutenção e escalabilidade:

1.  **Backend (`/backend`)**: API REST que lida com autenticação e lógica de tarefas.
2.  **Frontend (`/frontend`)**: Interface web simples e eficiente.
3.  **Banco de Dados**: SQLite, que armazena dados persistentes de forma leve.


## Como Rodar o Projeto

### Usando Docker (Recomendado)
Garante que o projeto rode exatamente igual em qualquer máquina.
1. Na raiz da pasta `DESAFIO FULLSTACK`, execute:
   ```powershell
   docker-compose up --build
   ```
2. Acesse o **Frontend**: `http://localhost:80`
3. Acesse a **API**: `http://localhost:3001`

### Instalação Manual
Se preferir rodar sem Docker:
1. Vá para a pasta do backend: `cd backend`
2. Instale: `npm install`
3. Inicie: `npm start`
4. Abra o arquivo `frontend/index.html` no seu navegador.
