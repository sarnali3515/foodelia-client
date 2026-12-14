export interface Meal {
    id: string;
    name: string;
    restaurant?: string;
    price: number;
    rating?: number;
    time?: string;
    createdAt?: string;
    category?: {
        id: string;
        name: string;
    };
    provider?: {
        id: string;
        restaurantName: string;
        logo: string;
        address: string;
    };
    image: string;
    description?: string;
    isAvailable?: boolean;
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