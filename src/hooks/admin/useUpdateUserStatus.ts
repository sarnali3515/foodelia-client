import useSWRMutation from "swr/mutation";

interface UpdateUserStatusArg {
    userId: string;
    status: "ACTIVE" | "SUSPENDED";
}

const updateUserStatusFetcher = async (url: string, { arg }: { arg: UpdateUserStatusArg }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}/${arg.userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: arg.status }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update user status");
    }

    return data;
};

export const useUpdateUserStatus = () => {
    const { trigger, isMutating } = useSWRMutation("/admin/users", updateUserStatusFetcher);

    return {
        updateUserStatus: trigger,
        isUpdating: isMutating,
    };
};