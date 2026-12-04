import { AuthGuard } from "@/components/shared/AuthGuard";

export default function ProviderLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthGuard allowedRoles={["PROVIDER"]}>
            {children}
        </AuthGuard>
    );
}