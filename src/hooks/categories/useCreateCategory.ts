import useSWRMutation from "swr/mutation";

interface CreateCategoryArg {
    name: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

const createCategoryFetcher = async (url: string, { arg }: { arg: CreateCategoryArg }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to create category");
    }

    return data;
};

export const useCreateCategory = () => {
    const { trigger, isMutating } = useSWRMutation("/category", createCategoryFetcher);

    return {
        createCategory: trigger,
        isCreating: isMutating,
    };
};