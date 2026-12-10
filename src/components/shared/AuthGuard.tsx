"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

interface AuthGuardProps {
    children: React.ReactNode;
    allowedRoles?: ("CUSTOMER" | "PROVIDER" | "ADMIN")[];
}

const dashboardRoutes = {
    CUSTOMER: "/customer/dashboard",
    PROVIDER: "/provider/dashboard",
    ADMIN: "/admin/dashboard",
};

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
    const { user, role, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (isLoading) return;

        if (!user) {
            router.replace(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
            return;
        }

        if (allowedRoles && (!role || !allowedRoles.includes(role))) {
            if (role && dashboardRoutes[role]) {
                router.replace(dashboardRoutes[role]);
            } else {
                router.replace("/");
            }
        }
    }, [isLoading, user, role, allowedRoles, router, pathname]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Skeleton className="h-12 w-12 rounded-full" />
            </div>
        );
    }

    if (!user || (allowedRoles && (!role || !allowedRoles.includes(role)))) {
        return null;
    }

    return <>{children}</>;
}