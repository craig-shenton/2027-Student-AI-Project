import { fileURLToPath } from 'node:url';

import express from 'express';
import nunjucks from 'nunjucks';

import index from './routes/index.js';

const views = fileURLToPath(new URL('./views/', import.meta.url));
const frontend = new URL('../node_modules/govuk-frontend/dist/govuk/', import.meta.url);

export function createApp(database) {
  const app = express();

  nunjucks.configure([views, fileURLToPath(new URL('../', frontend))], {
    autoescape: true,
    express: app,
  });

  app.use('/assets', express.static(fileURLToPath(new URL('./assets/', frontend))));
  app.get('/govuk-frontend.min.css', (_request, response) => {
    response.sendFile(fileURLToPath(new URL('./govuk-frontend.min.css', frontend)));
  });
  app.get('/govuk-error-summary.mjs', (_request, response) => {
    response.sendFile(fileURLToPath(new URL('./components/error-summary/error-summary.bundle.mjs', frontend)));
  });
  app.use(express.urlencoded({ extended: false, limit: '8kb' }));
  app.use(index(database));

  return app;
}
