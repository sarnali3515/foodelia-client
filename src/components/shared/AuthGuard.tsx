"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

interface AuthGuardProps {
    children: React.ReactNode;
    allowedRoles?: ("CUSTOMER" | "PROVIDER" | "ADMIN")[];
}

export function AuthGuard({ children, allowedRoles }: AuthGuardProps) {
    const { user, role, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login");
        }

        if (!isLoading && role && allowedRoles && !allowedRoles.includes(role)) {
            router.push("/");
        }
    }, [isLoading, user, role, allowedRoles, router]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Skeleton className="h-12 w-12 rounded-full" />
            </div>
        );
    }

    if (!user || (allowedRoles && role && !allowedRoles.includes(role))) {
        return null;
    }

    return <>{children}</>;
}