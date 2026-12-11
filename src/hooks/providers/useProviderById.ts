import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { ProviderResponse } from "@/types/provider";

export const useProviderById = (id?: string) => {
    const { data, error, isLoading } = useSWR<ProviderResponse>(
        id ? `/providers/${id}` : null,
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        provider: data?.data || null,
        meals: data?.data?.meals || [],
        isLoading,
        isError: !!error,
    };
};