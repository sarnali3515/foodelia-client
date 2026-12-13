import useSWRMutation from "swr/mutation";

interface CreateMealArg {
    name: string;
    price: number;
    categoryId: string;
    image?: string;
    description?: string;
    isAvailable?: boolean;
}

const createMealFetcher = async (url: string, { arg }: { arg: CreateMealArg }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create meal");
    }

    return data;
};

export const useCreateMeal = () => {
    const { trigger, isMutating } = useSWRMutation("/provider/meals", createMealFetcher);

    return {
        createMeal: trigger,
        isCreating: isMutating,
    };
};