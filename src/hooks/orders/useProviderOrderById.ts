import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { OrderResponse } from "@/types/order";

export const useProviderOrderById = (id?: string) => {
    const { data, error, isLoading, mutate } = useSWR<OrderResponse>(
        id ? `/provider/orders/${id}` : null,
        fetcher,
        {
            revalidateOnFocus: false,
            refreshInterval: 3000,
            refreshWhenHidden: false,
            refreshWhenOffline: false,
        }
    );

    return {
        order: data?.data || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};