import useSWRMutation from "swr/mutation";

interface UpdateStatusArg {
    orderId: string;
    status: string;
}

const updateStatusFetcher = async (url: string, { arg }: { arg: UpdateStatusArg }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: arg.status }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update status");
    }

    return data;
};

export const useUpdateOrderStatus = () => {
    const { trigger, isMutating } = useSWRMutation(
        "/provider/orders",
        updateStatusFetcher
    );

    return {
        updateStatus: trigger,
        isUpdating: isMutating,
    };
};