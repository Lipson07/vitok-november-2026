FROM node:24-bookworm-slim

WORKDIR /app
COPY --chown=node:node server.mjs package.json ./
COPY --chown=node:node db ./db
COPY --chown=node:node public ./public
RUN mkdir /data && chown node:node /data
USER node
ENV HOST=0.0.0.0 PORT=3000 DB_FILE=/data/volna.sqlite VITOK_CONTAINER=1
EXPOSE 3000
VOLUME ["/data"]
CMD ["node", "server.mjs"]
