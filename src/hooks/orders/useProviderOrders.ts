import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { OrdersResponse } from "@/types/order";

export const useProviderOrders = () => {
    const { data, error, isLoading, mutate } = useSWR<OrdersResponse>(
        "/provider/orders",
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        orders: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};