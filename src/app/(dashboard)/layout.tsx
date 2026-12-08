import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { AuthGuard } from "@/components/shared/AuthGuard";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthGuard>
            {/* Navbar fixed থাকায় pt-20 দেওয়া হলো */}
            <div className="min-h-screen pt-20 bg-[#FDFBF7] dark:bg-gray-950 transition-colors duration-300">

                <div className="flex items-start">

                    {/* Sidebar (ডেস্কটপে ফিক্সড, মোবাইলে হাইড) */}
                    <DashboardSidebar />

                    {/* Main Content Area */}
                    <main className="flex-1 min-w-0 p-5 sm:p-8 bg-[#FDFBF7] dark:bg-gray-900 transition-colors duration-300">
                        {children}
                    </main>

                </div>
            </div>
        </AuthGuard>
    );
}