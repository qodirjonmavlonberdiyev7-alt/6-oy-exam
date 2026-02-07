export interface CreateCategoryDto {
    name: string;
    country: string
}

export interface UpdateCategoryDto {
    name?: string;
    country?: string
}