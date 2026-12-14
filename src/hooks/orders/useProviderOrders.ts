import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { OrdersResponse } from "@/types/order";

export const useProviderOrders = (enabled: boolean = true) => {
    const { data, error, isLoading, mutate } = useSWR<OrdersResponse>(
        enabled ? "/provider/orders" : null,
        fetcher,
        {
            revalidateOnFocus: false,
            refreshInterval: 3000,
            refreshWhenHidden: false,
            refreshWhenOffline: false,
        }
    );

    return {
        orders: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};