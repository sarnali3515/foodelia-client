import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { ProvidersResponse } from "@/types/provider";

interface UseProvidersProps {
    search?: string;
}

export const useProviders = ({ search }: UseProvidersProps = {}) => {
    const query = new URLSearchParams();
    if (search) query.append("search", search);

    const queryString = query.toString();
    const url = `/providers${queryString ? `?${queryString}` : ""}`;

    const { data, error, isLoading, mutate } = useSWR<ProvidersResponse>(
        url,
        fetcher,
        { revalidateOnFocus: false, keepPreviousData: true }
    );

    return {
        providers: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        error,
        mutate,
    };
};