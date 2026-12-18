import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { AuthGuard } from "@/components/shared/AuthGuard";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthGuard allowedRoles={["CUSTOMER"]}>
            {/* <Navbar /> */}
            <div className="">

                <main className="">{children}</main>
            </div>
        </AuthGuard>
    );
}