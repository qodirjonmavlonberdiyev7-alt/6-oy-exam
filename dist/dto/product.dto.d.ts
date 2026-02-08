export interface CreateProductDto {
    name: string;
    description?: string;
    price: string;
    aksiya?: number;
    image_url?: string;
    categoryId?: number;
    chegirma?: number;
    extra?: Record<string, any>;
}
export interface UpdateProductDto {
    id: number;
    name?: string;
    description?: string;
    price?: string;
    aksiya?: number;
    image_url?: string;
    categoryId?: number;
    chegirma?: number;
    extra?: Record<string, any>;
}
//# sourceMappingURL=product.dto.d.ts.map