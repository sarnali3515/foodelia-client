import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { ProviderProfileResponse } from "@/types/provider";

export const useMyProfile = () => {
    const { data, error, isLoading, mutate } = useSWR<ProviderProfileResponse>(
        "/providers/profile",
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        profile: data?.data || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};