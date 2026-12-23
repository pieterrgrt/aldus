FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY app.mjs start.mjs ./
USER node
CMD ["node", "start.mjs"]
