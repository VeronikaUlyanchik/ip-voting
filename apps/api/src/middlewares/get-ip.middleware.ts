import { Context, Next } from 'koa';

export async function getIp(ctx: Context, next: Next) {
  const forwarded = ctx.get('x-forwarded-for');

  const ip = forwarded ? forwarded.split(',')[0].trim() : ctx.request.ip;

  if (!ip) {
    ctx.throw(400, 'Cannot define ip');
  }

  ctx.state.ip = ip;

  await next();
}
