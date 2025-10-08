import Router from '@koa/router';

import create from './actions/create';

const votingRouter = new Router();

create(votingRouter);

export default votingRouter;
