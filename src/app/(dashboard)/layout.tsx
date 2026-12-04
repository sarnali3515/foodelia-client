import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { AuthGuard } from "@/components/shared/AuthGuard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthGuard>
            <div className="flex h-screen bg-gray-50">
                {/* Sidebar*/}
                <DashboardSidebar />
                <main className="flex-1 overflow-y-auto p-8">{children}</main>
            </div>
        </AuthGuard>
    );
}