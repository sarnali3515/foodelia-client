import useSWRMutation from "swr/mutation";

interface UpdateQuantityArg {
    cartItemId: string;
    quantity: number;
}

export const useUpdateCartQuantity = () => {
    const { trigger, isMutating } = useSWRMutation(
        "/cart",
        async (url, { arg }: { arg: UpdateQuantityArg }) => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.cartItemId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ quantity: arg.quantity }),
            });
            if (!res.ok) throw new Error("Failed to update quantity");
            return res.json();
        }
    );

    return { updateQuantity: trigger, isUpdating: isMutating };
};

export const useRemoveCartItem = () => {
    const { trigger, isMutating } = useSWRMutation(
        "/cart",
        async (url, { arg }: { arg: { cartItemId: string } }) => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.cartItemId}`, {
                method: "DELETE",
                credentials: "include",
            });
            if (!res.ok) throw new Error("Failed to remove item");
            return res.json();
        }
    );

    return { removeItem: trigger, isRemoving: isMutating };
};