import Router from '@koa/router';
import { Context } from 'koa';

import { getIp } from '../../../middlewares/get-ip.middleware';
import { prisma } from '../../../prisma';

async function handler(ctx: Context) {
  const page = ctx.request.query.page || 1;
  const pageNumber = Math.max(1, Number(page));
  const take = 10;

  const ideasCount = await prisma.idea.count();

  const ideas = await prisma.idea.findMany({
    include: {
      votes: true,
    },
    orderBy: {
      votes: { _count: 'desc' },
    },
    take: take,
    skip: Number(pageNumber - 1) * 10,
  });

  ctx.status = 200;
  ctx.body = {
    data: ideas.map((i) => ({ ...i, isVoted: i.votes.some((v) => v.ip === ctx.state.ip) })),
    count: ideasCount,
    totalPages: Math.ceil(ideasCount / take),
    page: pageNumber,
  };
}

export default (router: Router) => {
  router.get('/', getIp, handler);
};
