import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('admin_user')
export class AdminUserEntity extends BaseEntity {
  @Column({ name: 'username', length: 50, unique: true })
  username: string;

  @Column({ name: 'password', length: 100 })
  password: string;

  @Column({ name: 'nickname', length: 50, default: '' })
  nickname: string;

  @Column({ name: 'role', length: 20, default: 'admin' })
  role: string;
}
