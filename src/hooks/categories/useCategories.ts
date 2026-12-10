import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { CategoriesResponse } from "@/types/category";

export const useCategories = () => {
    const { data, error, isLoading, mutate } = useSWR<CategoriesResponse>(
        "/category",
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        categories: data?.data || [],
        isLoading,
        isError: !!error,
        error,
        mutate,
    };
};