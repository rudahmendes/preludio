FROM node:24-alpine
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY VEXFLOW-LICENSE.txt ./
COPY server ./server
COPY public ./public
ENV HOST=0.0.0.0 DATA_DIR=/data
USER node
CMD ["node","server/server.cjs"]
