import useSWRMutation from "swr/mutation";

const cancelOrderFetcher = async (url: string) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "PATCH",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to cancel order");
    }

    return data;
};

export const useCancelOrder = (orderId: string) => {
    const { trigger, isMutating } = useSWRMutation(
        `/orders/${orderId}/cancel`,
        cancelOrderFetcher
    );

    return {
        cancelOrder: trigger,
        isCancelling: isMutating,
    };
};