import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";

interface Review {
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
    user: { name: string; image?: string };
}

interface ReviewsResponse {
    success: boolean;
    data: Review[];
    meta?: { total: number; page: number; limit: number; totalPages: number };
}

export const useMealReviews = (mealId?: string, page = 1, limit = 10) => {
    const { data, error, isLoading } = useSWR<ReviewsResponse>(
        mealId ? `/meals/${mealId}/reviews?page=${page}&limit=${limit}` : null,
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        reviews: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
    };
};