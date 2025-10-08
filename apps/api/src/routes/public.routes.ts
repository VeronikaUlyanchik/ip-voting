import Koa from 'koa';
import mount from 'koa-mount';

import ideaRouter from '../resources/idea/idea.routes';
import votingRouter from '../resources/voting/voting.routes';

export default (app: Koa) => {
  app.use(mount('/voting', votingRouter.routes()));
  app.use(mount('/voting', votingRouter.allowedMethods()));
  app.use(mount('/ideas', ideaRouter.routes()));
  app.use(mount('/ideas', ideaRouter.allowedMethods()));
};
