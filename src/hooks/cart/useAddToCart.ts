import useSWRMutation from "swr/mutation";
import { useSWRConfig } from "swr";

interface AddToCartArg {
    mealId: string;
    quantity: number;
}

const addToCartFetcher = async (url: string, { arg }: { arg: AddToCartArg }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to add to cart");
    }

    return data;
};

export const useAddToCart = () => {
    const { mutate } = useSWRConfig();

    const { trigger, isMutating } = useSWRMutation("/cart", addToCartFetcher, {
        onSuccess: () => {
            mutate("/cart");
        },
        onError: () => {
            mutate("/cart");
        },
    });

    return {
        addToCart: trigger,
        isAdding: isMutating,
    };
};