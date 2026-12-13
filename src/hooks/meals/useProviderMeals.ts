import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { MealsResponse } from "@/types/meal";

export const useProviderMeals = () => {
    const { data, error, isLoading, mutate } = useSWR<MealsResponse>(
        "/provider/meals/provider-meals",
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        meals: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};