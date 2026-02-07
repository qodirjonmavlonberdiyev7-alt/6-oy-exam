export interface CreateProductDto {
  name: string;
  description?: string;
  price: string;
  aksiya?: number;
  image_url?: string;
  brandId: number;
  categoryId: number;
  chegirma?: number;
}

export interface UpdateProductDto {
  id: number; 
  name?: string;
  description?: string;
  price?: string;
  aksiya?: number;
  image_url?: string;
  brandId?: number;
  categoryId?: number;
  chegirma?: number;
}

