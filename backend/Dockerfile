FROM node:22-alpine
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["node", "app.js"]
