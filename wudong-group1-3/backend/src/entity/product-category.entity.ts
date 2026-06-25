import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('product_category')
export class ProductCategoryEntity extends BaseEntity {
  @Column({ name: 'name', length: 50 })
  name: string;

  @Column({ name: 'description', type: 'varchar', length: 255, default: '' })
  description: string;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;
}
