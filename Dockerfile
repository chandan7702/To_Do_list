FROM node:alpine AS development

ENV NODE_ENV development
ENV BROWSER=none

WORKDIR /react-app

COPY ./package*.json /react-app

RUN npm install

COPY . .

CMD ["npm", "start"]

EXPOSE 3000
