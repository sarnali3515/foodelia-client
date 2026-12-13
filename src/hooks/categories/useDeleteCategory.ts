import useSWRMutation from "swr/mutation";

const deleteCategoryFetcher = async (url: string, { arg }: { arg: { categoryId: string } }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.categoryId}`, {
        method: "DELETE",
        credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete category");
    }

    return data;
};

export const useDeleteCategory = () => {
    const { trigger, isMutating } = useSWRMutation("/category", deleteCategoryFetcher);

    return {
        deleteCategory: trigger,
        isDeleting: isMutating,
    };
};