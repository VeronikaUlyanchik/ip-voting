import cors from '@koa/cors';
import dotenv from 'dotenv';
import http from 'http';
import Koa, { Context } from 'koa';
import bodyParser from 'koa-bodyparser';
import helmet from 'koa-helmet';
import koaQs from 'koa-qs';

import { routes } from './routes';

dotenv.config();

const initKoa = () => {
  const app = new Koa({ proxy: true });

  app.use(
    cors({
      origin: process.env.WEB_URL,
      credentials: true,
      allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
    }),
  );
  app.use(helmet());
  koaQs(app);
  app.use(
    bodyParser({
      enableTypes: ['json', 'form', 'text'],
      onerror: (err: Error, ctx: Context) => {
        const errText: string = err.stack || err.toString();
        // eslint-disable-next-line no-console
        console.log(`Unable to parse request body. ${errText}`);
        ctx.throw(422, 'Unable to parse request JSON.');
      },
    }),
  );

  routes(app);

  return app;
};

const app = initKoa();

const server = http.createServer(app.callback());

(async () => {
  server.listen(process.env.PORT || 3001, () => {
    // eslint-disable-next-line no-console
    console.log(`API server is listening on ${process.env.PORT} in ${process.env.APP_ENV} environment`);
  });
})();

export default server;
