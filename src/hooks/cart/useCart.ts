import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { CartResponse } from "@/types/cart";

export const useCart = (enabled: boolean = true) => {
    const { data, error, isLoading, mutate } = useSWR<CartResponse>(
        enabled ? "/cart" : null,
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        cartItems: data?.data || [],
        summary: data?.summary || { cartTotal: 0, itemCount: 0 },
        isLoading,
        isError: !!error,
        mutate,
    };
};