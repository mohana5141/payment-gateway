FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm config set fetch-retry-maxtimeout 600000 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm install


COPY . .

EXPOSE 8000

CMD ["npm", "start"]
