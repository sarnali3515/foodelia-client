import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { ReviewsResponse } from "@/types/review";

export const useMealReviews = (mealId?: string, page = 1, limit = 10) => {
    const { data, error, isLoading, mutate } = useSWR<ReviewsResponse>(
        mealId ? `/meals/${mealId}/reviews?page=${page}&limit=${limit}` : null,
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        reviews: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};