FROM node:latest

WORKDIR /

ARG srcDir="backend"

COPY $srcDir/package.json .
COPY $srcDir/yarn.lock .

RUN yarn install --frozen-lockfile
COPY $srcDir/ .
EXPOSE 3000
CMD ["node", "index.js"]
