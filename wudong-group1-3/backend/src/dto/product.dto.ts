export interface ProductSkuInput {
  skuCode: string;
  specName: string;
  price: number;
  stock: number;
}

export interface ProductImageInput {
  imageUrl: string;
  sortOrder?: number;
}

export class ProductInputDTO {
  categoryId: number;
  name: string;
  coverImage: string;
  summary: string;
  description: string;
  craftIntro: string;
  inheritorInfo: string;
  status?: string;
  basePrice?: number;
  skus?: ProductSkuInput[];
  images?: ProductImageInput[];
}
