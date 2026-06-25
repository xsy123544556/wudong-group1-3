import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('product_sku')
export class ProductSkuEntity extends BaseEntity {
  @Column({ name: 'product_id', type: 'int' })
  productId: number;

  @Column({ name: 'sku_code', length: 50 })
  skuCode: string;

  @Column({ name: 'spec_name', length: 100 })
  specName: string;

  @Column({ name: 'price', type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ name: 'stock', type: 'int', default: 0 })
  stock: number;
}
