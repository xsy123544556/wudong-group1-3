import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('product_image')
export class ProductImageEntity extends BaseEntity {
  @Column({ name: 'product_id', type: 'int' })
  productId: number;

  @Column({ name: 'image_url', length: 255 })
  imageUrl: string;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder: number;
}
