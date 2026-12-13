import useSWRMutation from "swr/mutation";

const deleteMealFetcher = async (url: string, { arg }: { arg: { mealId: string } }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.mealId}`, {
        method: "DELETE",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete meal");
    }

    return data;
};

export const useDeleteMeal = () => {
    const { trigger, isMutating } = useSWRMutation("/provider/meals", deleteMealFetcher);

    return {
        deleteMeal: trigger,
        isDeleting: isMutating,
    };
};