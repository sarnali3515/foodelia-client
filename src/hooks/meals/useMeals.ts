import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { MealsResponse } from "@/types/meal";

interface UseMealsProps {
    search?: string;
    categoryId?: string;
    minRating?: number;
    maxPrice?: number;
}

export const useMeals = ({ search, categoryId, minRating, maxPrice }: UseMealsProps = {}) => {
    const query = new URLSearchParams();

    if (search) query.append("search", search);
    if (categoryId) query.append("categoryId", categoryId);
    if (minRating) query.append("minRating", minRating.toString());
    if (maxPrice && maxPrice < 1000) query.append("maxPrice", maxPrice.toString());

    const queryString = query.toString();
    const url = `/provider/meals${queryString ? `?${queryString}` : ""}`;

    const { data, error, isLoading, mutate } = useSWR<MealsResponse>(url, fetcher, {
        revalidateOnFocus: false,
        keepPreviousData: true,
    });

    return {
        meals: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        error,
        mutate,
    };
};