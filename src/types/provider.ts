export interface Provider {
    id: string;
    restaurantName: string;
    description: string | null;
    address: string;
    logo: string | null;
    coverImage: string | null;
    openingTime: string | null;
    closingTime: string | null;
    createdAt: string;
    updatedAt: string;
    user?: {
        id: string;
        name: string;
        email: string;
    };
    _count?: {
        meals: number;
    };
    rating?: number;
}

export interface ProvidersResponse {
    success: boolean;
    data: Provider[];
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface ProviderResponse {
    success: boolean;
    data: Provider & {
        meals?: any[];
    };
}

export interface ProviderProfile {
    id: string;
    userId: string;
    restaurantName: string;
    description: string | null;
    address: string;
    logo: string | null;
    coverImage: string | null;
    openingTime: string | null;
    closingTime: string | null;
    user: {
        id: string;
        name: string;
        email: string;
        image: string | null;
        phone: string | null;
    };
}

export interface UpdateProviderProfileInput {
    restaurantName?: string;
    description?: string | null;
    address?: string;
    logo?: string | null;
    coverImage?: string | null;
    openingTime?: string | null;
    closingTime?: string | null;
}

export interface ProviderProfileResponse {
    success: boolean;
    data: ProviderProfile;
}