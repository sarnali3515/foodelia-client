export interface Review {
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
    user: {
        id?: string;
        name: string;
        image?: string;
    };
}

export interface ReviewsResponse {
    success: boolean;
    data: Review[];
    meta?: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface CreateReviewInput {
    orderId: string;
    rating: number;
    comment: string;
}

export interface UpdateReviewInput {
    rating?: number;
    comment?: string;
}

export interface ReviewResponse {
    success: boolean;
    data: Review;
    message?: string;
}