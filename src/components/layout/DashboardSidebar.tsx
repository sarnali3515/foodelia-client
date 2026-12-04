
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    ShoppingCart,
    Utensils,
    Users,
    ListOrdered,
    Settings,
    LogOut,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";

const sidebarMenus = {
    CUSTOMER: [
        { title: "Dashboard", url: "/customer/dashboard", icon: LayoutDashboard },
        { title: "My Cart", url: "/customer/cart", icon: ShoppingCart },
        { title: "My Orders", url: "/customer/orders", icon: ListOrdered },
    ],
    PROVIDER: [
        { title: "Dashboard", url: "/provider/dashboard", icon: LayoutDashboard },
        { title: "Manage Menu", url: "/provider/menu", icon: Utensils },
        { title: "Incoming Orders", url: "/provider/orders", icon: ListOrdered },
    ],
    ADMIN: [
        { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
        { title: "Users", url: "/admin/users", icon: Users },
        { title: "Categories", url: "/admin/categories", icon: Utensils },
        { title: "All Orders", url: "/admin/orders", icon: ListOrdered },
        { title: "Settings", url: "/admin/settings", icon: Settings },
    ],
};

export function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, role, isLoading } = useAuth();

    const handleLogout = async () => {
        try {
            const { error } = await signOut();

            if (error) {
                console.error("Logout failed:", error.message);
                return;
            }

            router.replace("/login");
            router.refresh();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    if (isLoading || !role || !sidebarMenus[role]) {
        return null;
    }

    const userRole = role;
    const menus = sidebarMenus[userRole];

    return (
        <aside className="w-64 bg-white border-r flex flex-col h-full shadow-sm">
            {/* Logo Section */}
            <div className="h-16 flex items-center px-6 border-b">
                <Link href="/" className="text-xl font-bold text-orange-600">
                    FoodHub{" "}
                    <span className="text-sm text-gray-500 font-normal">
                        ({userRole})
                    </span>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {menus.map((item) => {
                    const isActive =
                        pathname === item.url ||
                        pathname.startsWith(`${item.url}/`);

                    return (
                        <Link
                            key={item.title}
                            href={item.url}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-orange-100 text-orange-700"
                                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.title}
                        </Link>
                    );
                })}
            </nav>

            {/* User Info & Logout */}
            <div className="p-4 border-t">
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                            {user?.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                            {user?.email}
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
