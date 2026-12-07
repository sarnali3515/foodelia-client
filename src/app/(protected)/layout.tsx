import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { AuthGuard } from "@/components/shared/AuthGuard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthGuard>
            <Navbar />
            <div className="">

                <main className="py-5">{children}</main>
            </div>
        </AuthGuard>
    );
}