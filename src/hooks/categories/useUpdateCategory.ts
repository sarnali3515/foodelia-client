import useSWRMutation from "swr/mutation";

interface UpdateCategoryArg {
    categoryId: string;
    name?: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

const updateCategoryFetcher = async (url: string, { arg }: { arg: UpdateCategoryArg }) => {
    const { categoryId, ...body } = arg;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${categoryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update category");
    }

    return data;
};

export const useUpdateCategory = () => {
    const { trigger, isMutating } = useSWRMutation("/category", updateCategoryFetcher);

    return {
        updateCategory: trigger,
        isUpdating: isMutating,
    };
};