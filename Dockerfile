FROM node:24-alpine
WORKDIR /app
RUN mkdir /data && chown node:node /data
COPY i18n.js tempo.js pedal-score.js adaptive.js advice.js notation.js samples.js vexflow.js VEXFLOW-LICENSE.txt hands.js scores.js course.js extracts.js server.cjs index.html style.css engine.js menuet.js menuet.mid menuet.musicxml practice.js app.js reading.js progress.js ./
ENV HOST=0.0.0.0 DATA_DIR=/data
USER node
CMD ["node","server.cjs"]






