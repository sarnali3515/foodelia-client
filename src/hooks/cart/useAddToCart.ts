import useSWRMutation from "swr/mutation";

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
    const { trigger, isMutating } = useSWRMutation("/cart", addToCartFetcher);

    return {
        addToCart: trigger,
        isAdding: isMutating,
    };
};