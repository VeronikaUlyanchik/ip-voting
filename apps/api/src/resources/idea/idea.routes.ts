import Router from '@koa/router';

import list from './actions/list';

const ideaRouter = new Router();

list(ideaRouter);

export default ideaRouter;
