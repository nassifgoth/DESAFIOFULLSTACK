# Estágio de Build
FROM node:20-slim AS builder

WORKDIR /app

# Copia arquivos de dependência
COPY package*.json ./
COPY prisma ./prisma/

# Instala dependências
RUN npm install

# Copia o código fonte
COPY . .

# Gera o Prisma Client
RUN npx prisma generate

# Estágio de Execução
FROM node:20-slim

WORKDIR /app

# Instala openssl para o Prisma
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Copia o necessário do builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/src ./src
COPY --from=builder /app/prisma ./prisma

# Porta do Backend
EXPOSE 3001

CMD ["npm", "start"]
