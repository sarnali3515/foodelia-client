import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { Meal } from "@/types/meal";

interface MealDetailsResponse {
    success: boolean;
    data: Meal;
}

export const useMealById = (id?: string) => {
    const { data, error, isLoading } = useSWR<MealDetailsResponse>(
        id ? `/provider/meals/${id}` : null,
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        meal: data?.data || null,
        isLoading,
        isError: !!error,
    };
};