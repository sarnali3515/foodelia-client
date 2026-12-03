import { useSession } from "@/lib/auth-client";

export type UserRole = "CUSTOMER" | "PROVIDER" | "ADMIN";

export const useAuth = () => {
    const { data: session, isPending } = useSession();
    return {
        user: session?.user || null,
        role: (session?.user?.role as UserRole) || null,
        isLoading: isPending,
        isAuthenticated: !!session?.user,
    };
};