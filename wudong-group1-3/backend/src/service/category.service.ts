import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategoryEntity } from '../entity';

@Provide()
export class CategoryService {
  @InjectEntityModel(ProductCategoryEntity)
  categoryModel: Repository<ProductCategoryEntity>;

  async list() {
    return this.categoryModel.find({
      where: {
        isDeleted: 0,
      },
      order: {
        sortOrder: 'ASC',
        id: 'DESC',
      },
    });
  }
}
