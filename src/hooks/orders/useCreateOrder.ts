import useSWRMutation from "swr/mutation";
import { CreateOrderInput, CreateOrderResponse } from "@/types/order";

const createOrderFetcher = async (url: string, { arg }: { arg: CreateOrderInput }): Promise<CreateOrderResponse> => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create order");
    }

    return data;
};

export const useCreateOrder = () => {
    const { trigger, isMutating, error } = useSWRMutation(
        "/orders",
        createOrderFetcher
    );

    return {
        createOrder: trigger,
        isCreating: isMutating,
        createError: error,
    };
};