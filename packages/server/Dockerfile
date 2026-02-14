FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY packages/shared/package*.json ./packages/shared/
COPY packages/server/package*.json ./packages/server/
COPY packages/client/package*.json ./packages/client/
RUN npm install --workspace=packages/server --workspace=packages/shared --omit=dev
COPY packages/shared/ ./packages/shared/
COPY packages/server/ ./packages/server/

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 3001
CMD ["node", "--import", "tsx/esm", "packages/server/src/index.ts"]
