export interface Meal {
    id: string;
    name: string;
    price: number;
    image: string;
    description?: string;
    time?: string;
    rating?: number;
    reviewCount?: number;
    isAvailable?: boolean;
    _count?: { reviews: number };
    reviews?: Array<{ rating: number }>;
    createdAt: string;
    provider?: {
        id: string;
        restaurantName: string;
        logo?: string;
        address?: string;
    };
    category?: {
        id: string;
        name: string;
    };
}

export interface MealsResponse {
    success: boolean;
    data: Meal[];
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}