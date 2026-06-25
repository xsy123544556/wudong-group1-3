import { Controller, Get, Inject } from '@midwayjs/core';
import { success } from '../common/response';
import { CategoryService } from '../service/category.service';

@Controller('/api/categories')
export class CategoryController {
  @Inject()
  categoryService: CategoryService;

  @Get('/list')
  async list() {
    const list = await this.categoryService.list();
    return success(list);
  }
}
