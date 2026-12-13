import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { UsersResponse } from "@/types/user";

export const useAdminUsers = () => {
    const { data, error, isLoading, mutate } = useSWR<UsersResponse>(
        "/admin/users",
        fetcher,
        { revalidateOnFocus: false }
    );

    return {
        users: data?.data || [],
        meta: data?.meta || null,
        isLoading,
        isError: !!error,
        mutate,
    };
};