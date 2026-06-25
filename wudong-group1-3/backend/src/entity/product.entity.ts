import { Column, Entity } from 'typeorm';
import { BaseEntity } from './base.entity';

@Entity('product')
export class ProductEntity extends BaseEntity {
  @Column({ name: 'category_id', type: 'int' })
  categoryId: number;

  @Column({ name: 'name', length: 100 })
  name: string;

  @Column({ name: 'cover_image', length: 255, default: '' })
  coverImage: string;

  @Column({ name: 'summary', type: 'varchar', length: 255, default: '' })
  summary: string;

  @Column({ name: 'description', type: 'text' })
  description: string;

  @Column({ name: 'craft_intro', type: 'text' })
  craftIntro: string;

  @Column({ name: 'inheritor_info', type: 'text' })
  inheritorInfo: string;

  @Column({ name: 'status', type: 'varchar', length: 20, default: 'on_sale' })
  status: string;

  @Column({ name: 'base_price', type: 'decimal', precision: 10, scale: 2, default: 0 })
  basePrice: number;
}
