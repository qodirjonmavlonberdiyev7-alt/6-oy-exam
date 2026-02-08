export interface CreateProductDto {
  title: string;
  description?: string;
  quantity: number;
  price: string;
  categoryId?: number;
  extra?: Record<string, any>;
}

export interface UpdateProductDto {
  id?: number; 
  title?: string;
  description?: string;
  price?: string;
  quantity?: number;
  categoryId?: number;
   extra?: Record<string, any>;
}

