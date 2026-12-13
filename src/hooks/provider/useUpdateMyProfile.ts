import useSWRMutation from "swr/mutation";
import { UpdateProviderProfileInput } from "@/types/provider";

const updateProfileFetcher = async (
    url: string,
    { arg }: { arg: UpdateProviderProfileInput }
) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(arg),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update profile");
    }

    return data;
};

export const useUpdateMyProfile = () => {
    const { trigger, isMutating } = useSWRMutation(
        "/providers/profile",
        updateProfileFetcher
    );

    return {
        updateProfile: trigger,
        isUpdating: isMutating,
    };
};