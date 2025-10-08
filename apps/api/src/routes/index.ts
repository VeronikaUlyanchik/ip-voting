import Koa from 'koa';

import publicRoutes from './public.routes';

export const routes = (app: Koa) => {
  publicRoutes(app);
};
