import useSWRMutation from "swr/mutation";

interface UpdateMealArg {
    mealId: string;
    name?: string;
    price?: number;
    categoryId?: string;
    image?: string;
    description?: string;
    isAvailable?: boolean;
}

const updateMealFetcher = async (url: string, { arg }: { arg: UpdateMealArg }) => {
    const { mealId, ...body } = arg;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${mealId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update meal");
    }

    return data;
};

export const useUpdateMeal = () => {
    const { trigger, isMutating } = useSWRMutation("/provider/meals", updateMealFetcher);

    return {
        updateMeal: trigger,
        isUpdating: isMutating,
    };
};