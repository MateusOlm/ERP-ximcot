FROM node:24-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN ./node_modules/.bin/esbuild src/main/server.ts \
    --bundle \
    --platform=node \
    --format=cjs \
    --packages=external \
    --target=node24 \
    --outfile=dist/server.cjs

FROM node:24-bookworm-slim AS runtime

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=5000

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

COPY --from=build --chown=node:node /app/dist ./dist

USER node

EXPOSE 5000

CMD ["node", "dist/server.cjs"]
