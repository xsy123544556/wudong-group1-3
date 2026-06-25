import { MidwayConfig } from '@midwayjs/core';
import { join } from 'path';
import {
  AdminUserEntity,
  FavoriteEntity,
  ProductCategoryEntity,
  ProductEntity,
  ProductImageEntity,
  ProductSkuEntity,
} from '../entity';

export default {
  keys: 'wudong-group1-heritage-secret',
  koa: {
    port: 3000,
    middleware: ['authMiddleware'],
  },
  jwt: {
    secret: 'wudong-group1-jwt-secret',
    expiresIn: '7d',
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'mysql',
        host: '127.0.0.1',
        port: 3306,
        username: 'root',
        password: '123456',
        database: 'wudong_group1',
        synchronize: false,
        logging: false,
        entities: [
          AdminUserEntity,
          FavoriteEntity,
          ProductCategoryEntity,
          ProductEntity,
          ProductImageEntity,
          ProductSkuEntity,
        ],
      },
    },
  },
  staticFile: {
    dirs: {
      default: {
        prefix: '/public/',
        dir: join(__dirname, '../../public'),
      },
    },
  },
} as MidwayConfig;
