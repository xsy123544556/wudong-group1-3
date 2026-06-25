import { Inject, Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { JwtService } from '@midwayjs/jwt';
import { Repository } from 'typeorm';
import { AdminUserEntity } from '../entity';

@Provide()
export class AuthService {
  @InjectEntityModel(AdminUserEntity)
  adminUserModel: Repository<AdminUserEntity>;

  @Inject()
  jwt: JwtService;

  async login(username: string, password: string) {
    const admin = await this.adminUserModel.findOne({
      where: {
        username,
        password,
        isDeleted: 0,
      },
    });

    if (!admin) {
      return null;
    }

    const token = await this.jwt.sign({
      id: admin.id,
      username: admin.username,
      role: admin.role,
    });

    return {
      token,
      userInfo: {
        id: admin.id,
        username: admin.username,
        nickname: admin.nickname,
        role: admin.role,
      },
    };
  }
}
