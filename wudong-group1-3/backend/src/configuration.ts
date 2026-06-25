import { Configuration } from '@midwayjs/core';
import * as koa from '@midwayjs/koa';
import * as typeorm from '@midwayjs/typeorm';
import * as jwt from '@midwayjs/jwt';
import * as path from 'path';

@Configuration({
  imports: [koa, typeorm, jwt],
  importConfigs: [path.join(__dirname, './config')],
})
export class ApplicationContext {}
