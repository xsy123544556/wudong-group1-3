import {
  Body,
  Controller,
  Del,
  Get,
  Inject,
  Param,
  Post,
  Put,
  Query,
} from '@midwayjs/core';
import { Context } from '@midwayjs/koa';
import { fail, success } from '../common/response';
import { PageQuery } from '../common/types';
import { ProductInputDTO } from '../dto/product.dto';
import { ProductService } from '../service/product.service';

@Controller('/api/products')
export class ProductController {
  @Inject()
  ctx: Context;

  @Inject()
  productService: ProductService;

  @Get('/list')
  async list(@Query() query: PageQuery) {
    return success(await this.productService.list(query));
  }

  @Get('/detail/:id')
  async detail(@Param('id') id: number) {
    const data = await this.productService.detail(Number(id));
    if (!data) {
      return fail('记录不存在', 404);
    }
    return success(data);
  }

  @Post('/create')
  async create(@Body() body: ProductInputDTO) {
    if (!body?.name || !body?.categoryId) {
      return fail();
    }
    return success(await this.productService.create(body));
  }

  @Put('/update/:id')
  async update(@Param('id') id: number, @Body() body: ProductInputDTO) {
    if (!body?.name || !body?.categoryId) {
      return fail();
    }
    const exists = await this.productService.detail(Number(id));
    if (!exists) {
      return fail('记录不存在', 404);
    }
    return success(await this.productService.update(Number(id), body));
  }

  @Del('/delete/:id')
  async remove(@Param('id') id: number) {
    const exists = await this.productService.detail(Number(id));
    if (!exists) {
      return fail('记录不存在', 404);
    }
    await this.productService.remove(Number(id));
    return success(true);
  }

  @Post('/favorite/:id')
  async favorite(@Param('id') id: number) {
    const userId = this.ctx.state.user?.id || 1;
    return success(await this.productService.favorite(Number(id), userId));
  }

  @Post('/toggle-status/:id')
  async toggleStatus(@Param('id') id: number, @Body() body: { status: string }) {
    if (!body?.status) {
      return fail();
    }
    const exists = await this.productService.detail(Number(id));
    if (!exists) {
      return fail('记录不存在', 404);
    }
    return success(await this.productService.toggleStatus(Number(id), body.status));
  }
}
