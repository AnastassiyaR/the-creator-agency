FROM node:26-alpine
WORKDIR /app
RUN npm install -g corepack@0.37.0 && corepack enable
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
COPY package.json yarn.lock .yarnrc.yml ./
RUN yarn install --immutable
COPY . .
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build yarn build
EXPOSE 4000
CMD ["sh", "-c", "yarn db:init && yarn start"]
