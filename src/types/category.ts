export interface Category {
    id: string;
    name: string;
    description?: string;
    image?: string;
    isActive: boolean;
    createdAt: string;
}

export interface CategoriesResponse {
    success: boolean;
    data: Category[];
}