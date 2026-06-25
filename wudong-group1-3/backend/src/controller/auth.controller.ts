import { Body, Controller, Inject, Post } from '@midwayjs/core';
import { success, fail } from '../common/response';
import { LoginDTO } from '../dto/auth.dto';
import { AuthService } from '../service/auth.service';

@Controller('/api/auth')
export class AuthController {
  @Inject()
  authService: AuthService;

  @Post('/login')
  async login(@Body() body: LoginDTO) {
    if (!body?.username || !body?.password) {
      return fail();
    }

    const result = await this.authService.login(body.username, body.password);
    if (!result) {
      return fail('账号或密码错误', 400);
    }

    return success(result);
  }
}
