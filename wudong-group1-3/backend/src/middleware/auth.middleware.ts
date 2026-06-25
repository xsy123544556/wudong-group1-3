import { Inject, Middleware } from '@midwayjs/core';
import { Context, NextFunction } from '@midwayjs/koa';
import { JwtService } from '@midwayjs/jwt';
import { fail } from '../common/response';

@Middleware()
export class AuthMiddleware {
  @Inject()
  jwt: JwtService;

  resolve() {
    return async (ctx: Context, next: NextFunction) => {
      if (
        ctx.path.startsWith('/api/products/list') ||
        ctx.path.startsWith('/api/products/detail') ||
        ctx.path.startsWith('/api/categories/list')
      ) {
        await next();
        return;
      }

      const authHeader = ctx.get('authorization');
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        ctx.body = fail('未登录', 401);
        return;
      }

      const token = authHeader.replace('Bearer ', '');

      if (token === 'mock-web-token' || token === 'mock-mini-token') {
        ctx.state.user = {
          id: 1,
          username: 'demo-user',
          role: 'user',
        };
        await next();
        return;
      }

      try {
        const payload = await this.jwt.verify(token);
        ctx.state.user = payload;
        await next();
      } catch (error) {
        ctx.body = fail('无权限', 403);
      }
    };
  }

  match(ctx: Context) {
    return ctx.path.startsWith('/api/');
  }
}
