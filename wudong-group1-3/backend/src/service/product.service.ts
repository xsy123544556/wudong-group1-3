import { Provide } from '@midwayjs/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Like, Repository } from 'typeorm';
import { PageQuery } from '../common/types';
import {
  FavoriteEntity,
  ProductEntity,
  ProductImageEntity,
  ProductSkuEntity,
} from '../entity';
import { ProductInputDTO } from '../dto/product.dto';

@Provide()
export class ProductService {
  @InjectEntityModel(ProductEntity)
  productModel: Repository<ProductEntity>;

  @InjectEntityModel(ProductSkuEntity)
  productSkuModel: Repository<ProductSkuEntity>;

  @InjectEntityModel(ProductImageEntity)
  productImageModel: Repository<ProductImageEntity>;

  @InjectEntityModel(FavoriteEntity)
  favoriteModel: Repository<FavoriteEntity>;

  async list(query: PageQuery) {
    const page = Number(query.page || 1);
    const pageSize = Number(query.pageSize || 10);
    const where: any = { isDeleted: 0 };

    if (query.keyword) {
      where.name = Like(`%${query.keyword}%`);
    }

    if (query.categoryId) {
      where.categoryId = Number(query.categoryId);
    }

    if (query.status) {
      where.status = query.status;
    }

    const [list, total] = await this.productModel.findAndCount({
      where,
      order: { id: 'DESC' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    const productIds = list.map(item => item.id);
    const skuRows = productIds.length
      ? await this.productSkuModel.find({
          where: productIds.map(productId => ({ productId, isDeleted: 0 })),
        })
      : [];

    const skuMap = new Map<number, ProductSkuEntity[]>();
    skuRows.forEach(item => {
      const group = skuMap.get(item.productId) || [];
      group.push(item);
      skuMap.set(item.productId, group);
    });

    return {
      total,
      page,
      pageSize,
      list: list.map(item => {
        const skus = skuMap.get(item.id) || [];
        const totalStock = skus.reduce((sum, sku) => sum + Number(sku.stock), 0);
        return {
          ...item,
          skus,
          soldOut: totalStock <= 0,
        };
      }),
    };
  }

  async detail(id: number) {
    const product = await this.productModel.findOne({
      where: { id, isDeleted: 0 },
    });

    if (!product) {
      return null;
    }

    const [skus, images, favoriteCount] = await Promise.all([
      this.productSkuModel.find({
        where: { productId: id, isDeleted: 0 },
        order: { id: 'ASC' },
      }),
      this.productImageModel.find({
        where: { productId: id, isDeleted: 0 },
        order: { sortOrder: 'ASC', id: 'ASC' },
      }),
      this.favoriteModel.count({
        where: { productId: id, isDeleted: 0 },
      }),
    ]);

    return {
      ...product,
      skus,
      images,
      favoriteCount,
      soldOut: skus.reduce((sum, sku) => sum + Number(sku.stock), 0) <= 0,
    };
  }

  async create(input: ProductInputDTO) {
    const product = await this.productModel.save(
      this.productModel.create({
        categoryId: input.categoryId,
        name: input.name,
        coverImage: input.coverImage,
        summary: input.summary,
        description: input.description,
        craftIntro: input.craftIntro,
        inheritorInfo: input.inheritorInfo,
        status: input.status || 'on_sale',
        basePrice: input.basePrice || 0,
      })
    );

    await this.replaceChildren(product.id, input);
    return this.detail(product.id);
  }

  async update(id: number, input: ProductInputDTO) {
    await this.productModel.update(
      { id, isDeleted: 0 },
      {
        categoryId: input.categoryId,
        name: input.name,
        coverImage: input.coverImage,
        summary: input.summary,
        description: input.description,
        craftIntro: input.craftIntro,
        inheritorInfo: input.inheritorInfo,
        status: input.status || 'on_sale',
        basePrice: input.basePrice || 0,
      }
    );

    await this.replaceChildren(id, input);
    return this.detail(id);
  }

  async remove(id: number) {
    await this.productModel.update({ id }, { isDeleted: 1 });
    await this.productSkuModel.update({ productId: id }, { isDeleted: 1 });
    await this.productImageModel.update({ productId: id }, { isDeleted: 1 });
    return true;
  }

  async toggleStatus(id: number, status: string) {
    await this.productModel.update({ id, isDeleted: 0 }, { status });
    return this.detail(id);
  }

  async favorite(productId: number, userId: number) {
    const existing = await this.favoriteModel.findOne({
      where: {
        productId,
        userId,
      },
    });

    if (existing && existing.isDeleted === 0) {
      return { repeated: true };
    }

    if (existing) {
      await this.favoriteModel.update({ id: existing.id }, { isDeleted: 0 });
      return { repeated: false };
    }

    await this.favoriteModel.save(
      this.favoriteModel.create({
        productId,
        userId,
      })
    );

    return { repeated: false };
  }

  private async replaceChildren(productId: number, input: ProductInputDTO) {
    await this.productSkuModel.update({ productId }, { isDeleted: 1 });
    await this.productImageModel.update({ productId }, { isDeleted: 1 });

    if (input.skus?.length) {
      await this.productSkuModel.save(
        input.skus.map(item =>
          this.productSkuModel.create({
            productId,
            skuCode: item.skuCode,
            specName: item.specName,
            price: item.price,
            stock: item.stock,
          })
        )
      );
    }

    if (input.images?.length) {
      await this.productImageModel.save(
        input.images.map((item, index) =>
          this.productImageModel.create({
            productId,
            imageUrl: item.imageUrl,
            sortOrder: item.sortOrder ?? index + 1,
          })
        )
      );
    }
  }
}
