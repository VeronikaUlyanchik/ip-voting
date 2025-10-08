import Router from '@koa/router';
import { Context, Next } from 'koa';

import { getIp } from '../../../middlewares/get-ip.middleware';
import { prisma } from '../../../prisma';

type CreateVoteContext = Context;

const MAX_ALLOWED_VOTE_FOR_IP = 10;

async function validator(ctx: CreateVoteContext, next: Next) {
  const votes = await prisma.vote.count({ where: { ip: ctx.state.ip } });

  if (votes >= MAX_ALLOWED_VOTE_FOR_IP) {
    ctx.assert(votes < MAX_ALLOWED_VOTE_FOR_IP, 429, 'Vote limit reached for this IP');
  }

  const idea = await prisma.idea.findFirst({
    where: {
      id: ctx.params.ideaId,
    },
    include: {
      votes: {
        where: {
          ip: ctx.state.ip,
        },
      },
    },
  });

  ctx.assert(idea, 404, 'Idea was not found');
  ctx.assert(!idea.votes.length, 409, 'Vote already exists');

  await next();
}

async function handler(ctx: Context) {
  const vote = await prisma.vote.create({
    data: {
      ip: ctx.state.ip,
      ideaId: ctx.params.ideaId,
    },
    select: {
      ideaId: true,
      id: true,
    },
  });

  ctx.status = 201;
  ctx.body = { vote };
}

export default (router: Router<unknown>) => {
  router.post('/:ideaId', getIp, validator, handler);
};
