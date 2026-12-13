"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    ShoppingCart,
    Utensils,
    Users,
    ListOrdered,
    Settings,
} from "lucide-react";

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
        { title: "Profile", url: "/provider/profile", icon: Settings },
    ],
    ADMIN: [
        { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
        { title: "Users", url: "/admin/users", icon: Users },
        { title: "Categories", url: "/admin/categories", icon: Utensils },
        { title: "All Orders", url: "/admin/all-orders", icon: ListOrdered },
        // { title: "Settings", url: "/admin/settings", icon: Settings },
    ],
};

export function DashboardSidebar() {
    const pathname = usePathname();
    const { role, isLoading } = useAuth();

    if (isLoading || !role || !sidebarMenus[role as keyof typeof sidebarMenus]) {
        return null;
    }

    const menus = sidebarMenus[role as keyof typeof sidebarMenus];

    return (
        <aside className="w-64 shrink-0 sticky top-20 h-[calc(100vh-5rem)] bg-[#FDFBF7] dark:bg-gray-950 border-r border-orange-100/80 dark:border-gray-800 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-colors duration-300 hidden lg:block">

            <nav className="h-full px-4 py-6 space-y-2 overflow-y-auto no-scrollbar">

                <p className="px-3 mb-3 text-[10px] font-bold tracking-[0.16em] uppercase text-gray-400 dark:text-gray-500">
                    Main Menu
                </p>

                {menus.map((item) => {
                    const isActive =
                        pathname === item.url ||
                        pathname.startsWith(`${item.url}/`);

                    return (
                        <Link
                            key={item.title}
                            href={item.url}
                            className={cn(
                                "group relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                                isActive
                                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                                    : "text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-600 dark:hover:text-orange-400"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "w-4.75 h-4.75 shrink-0 transition-transform duration-200",
                                    !isActive && "group-hover:scale-110"
                                )}
                                strokeWidth={isActive ? 2.3 : 2}
                            />

                            <span>{item.title}</span>

                            {isActive && (
                                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/90" />
                            )}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}