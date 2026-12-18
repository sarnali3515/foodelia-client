"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/cart";
import { useMeals } from "@/hooks/meals";
import { useProviderOrders, useOrders } from "@/hooks/orders";
import { signOut } from "@/lib/auth-client";
import { toast } from "sonner";
import {
    UtensilsCrossed,
    Sun,
    Moon,
    Search,
    Menu,
    X,
    ChevronDown,
    LayoutDashboard,
    ListOrdered,
    LogOut,
    ShoppingCart,
    Utensils,
    Users,
    Bell,
    Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const mobileSidebarMenus = {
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
    ],
};

interface NotificationItem {
    id: string;
    title: string;
    description: string;
    href: string;
    type: "new-order" | "order-status";
    createdAt?: string;
}

const NOTIFICATION_STORAGE_KEY = "foodelia_notifications";
const SEEN_PROVIDER_ORDERS_KEY = "foodelia_seen_provider_orders";
const SEEN_CUSTOMER_STATUS_KEY = "foodelia_seen_customer_status";

function loadNotifications(): NotificationItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveNotifications(notifications: NotificationItem[]) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(notifications));
    } catch {
        // ignore
    }
}

function loadSeenOrderIds(): Set<string> {
    if (typeof window === "undefined") return new Set();
    try {
        const raw = localStorage.getItem(SEEN_PROVIDER_ORDERS_KEY);
        return new Set(raw ? JSON.parse(raw) : []);
    } catch {
        return new Set();
    }
}

function saveSeenOrderIds(ids: Set<string>) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(SEEN_PROVIDER_ORDERS_KEY, JSON.stringify([...ids]));
    } catch {
        // ignore
    }
}

function loadSeenCustomerStatuses(): Record<string, string> {
    if (typeof window === "undefined") return {};
    try {
        const raw = localStorage.getItem(SEEN_CUSTOMER_STATUS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function saveSeenCustomerStatuses(statuses: Record<string, string>) {
    if (typeof window === "undefined") return;
    try {
        localStorage.setItem(SEEN_CUSTOMER_STATUS_KEY, JSON.stringify(statuses));
    } catch {
        // ignore
    }
}

function NotificationList({
    notifications,
    onNotificationClick,
    onClearAll,
}: {
    notifications: NotificationItem[];
    onNotificationClick: (notification: NotificationItem) => void;
    onClearAll: () => void;
}) {
    if (notifications.length === 0) {
        return (
            <div className="p-4 text-sm text-gray-500 text-center">
                No notifications
            </div>
        );
    }

    return (
        <>
            <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800 flex justify-end">
                <button
                    type="button"
                    onClick={onClearAll}
                    className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                >
                    Clear All
                </button>
            </div>
            <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                    <button
                        key={notification.id}
                        type="button"
                        onClick={() => onNotificationClick(notification)}
                        className="w-full flex items-start gap-3 p-3 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors text-left border-b border-gray-50 dark:border-gray-800 last:border-b-0"
                    >
                        <div className="mt-1 w-2 h-2 rounded-full shrink-0 bg-orange-500" />
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                                {notification.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                {notification.description}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </>
    );
}

export function Navbar() {
    const { theme, setTheme } = useTheme();
    const { user, role, isLoading } = useAuth();
    const { cartItems } = useCart(!isLoading && role === "CUSTOMER");

    const pathname = usePathname();
    const router = useRouter();

    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [notificationOpen, setNotificationOpen] = useState(false);

    const [notifications, setNotifications] = useState<NotificationItem[]>([]);

    const seenProviderOrders = useRef<Set<string>>(new Set());
    const seenCustomerStatuses = useRef<Record<string, string>>({});
    const desktopNotificationRef = useRef<HTMLDivElement>(null);
    const mobileNotificationRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const userMenuRef = useRef<HTMLDivElement>(null);

    const { meals } = useMeals({
        search: searchQuery.trim(),
    });

    const { orders: providerOrders } = useProviderOrders(!isLoading && role === "PROVIDER");
    const { orders: customerOrders } = useOrders(!isLoading && role === "CUSTOMER");

    const searchResults = searchQuery.trim().length > 0 ? meals.slice(0, 5) : [];

    const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const isDashboardRoute =
        pathname.startsWith("/customer") ||
        pathname.startsWith("/provider") ||
        pathname.startsWith("/admin");

    useEffect(() => {
        setMounted(true);
        setNotifications(loadNotifications());
        seenProviderOrders.current = loadSeenOrderIds();
        seenCustomerStatuses.current = loadSeenCustomerStatuses();

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        saveNotifications(notifications);
    }, [notifications, mounted]);

    useEffect(() => {
        setMobileMenuOpen(false);
        setUserMenuOpen(false);
        setSearchOpen(false);
        setNotificationOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
                setSearchOpen(false);
            }

            const isInsideDesktop =
                desktopNotificationRef.current &&
                desktopNotificationRef.current.contains(e.target as Node);
            const isInsideMobile =
                mobileNotificationRef.current &&
                mobileNotificationRef.current.contains(e.target as Node);

            if (!isInsideDesktop && !isInsideMobile) {
                setNotificationOpen(false);
            }

            if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    // Provider new-order notifications (ID-based tracking)
    useEffect(() => {
        if (role !== "PROVIDER") return;
        if (!providerOrders || providerOrders.length === 0) return;

        const seen = seenProviderOrders.current;

        // First ever load: mark all existing orders as seen, no notifications
        if (seen.size === 0) {
            providerOrders.forEach((order) => seen.add(order.id));
            saveSeenOrderIds(seen);
            return;
        }

        const newOrders = providerOrders.filter((order) => !seen.has(order.id));

        if (newOrders.length > 0) {
            const newNotifications: NotificationItem[] = newOrders.map((order) => ({
                id: `new-order-${order.id}`,
                title: "New order received",
                description: `Order #${order.id.slice(-6).toUpperCase()} from ${order.customer?.name || "Customer"}`,
                href: `/provider/orders/${order.id}`,
                type: "new-order",
                createdAt: order.createdAt,
            }));

            setNotifications((prev) => {
                const merged = [...newNotifications, ...prev];
                const unique = Array.from(new Map(merged.map((n) => [n.id, n])).values());
                return unique.slice(0, 20);
            });
        }

        providerOrders.forEach((order) => seen.add(order.id));
        saveSeenOrderIds(seen);
    }, [providerOrders, role]);

    // Customer order-status notifications (status-based tracking)
    useEffect(() => {
        if (role !== "CUSTOMER") return;
        if (!customerOrders || customerOrders.length === 0) return;

        const seen = seenCustomerStatuses.current;

        // First ever load: mark all current statuses as seen
        if (Object.keys(seen).length === 0) {
            customerOrders.forEach((order) => {
                seen[order.id] = order.status;
            });
            saveSeenCustomerStatuses(seen);
            return;
        }

        const changed: NotificationItem[] = [];

        customerOrders.forEach((order) => {
            const prevStatus = seen[order.id];
            if (prevStatus && prevStatus !== order.status) {
                changed.push({
                    id: `status-${order.id}-${order.status}`,
                    title: `Your order is ${order.status}`,
                    description: `Order #${order.id.slice(-6).toUpperCase()} updated`,
                    href: `/customer/orders/${order.id}`,
                    type: "order-status",
                    createdAt: order.createdAt,
                });
            }
            seen[order.id] = order.status;
        });

        if (changed.length > 0) {
            setNotifications((prev) => {
                const merged = [...changed, ...prev];
                const unique = Array.from(new Map(merged.map((n) => [n.id, n])).values());
                return unique.slice(0, 20);
            });
        }

        saveSeenCustomerStatuses(seen);
    }, [customerOrders, role]);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const dashboardHref =
        role === "ADMIN"
            ? "/admin/dashboard"
            : role === "PROVIDER"
                ? "/provider/dashboard"
                : "/customer/dashboard";

    const userName = user?.name || "My Account";

    const roleMenus =
        role && role in mobileSidebarMenus
            ? mobileSidebarMenus[role as keyof typeof mobileSidebarMenus]
            : [];

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setSearchOpen(value.trim().length > 0);
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query) return;

        setMobileMenuOpen(false);
        setSearchOpen(false);
        router.push(`/meals?search=${encodeURIComponent(query)}`);
    };

    const handleSelectMeal = (mealId: string) => {
        setSearchOpen(false);
        setSearchQuery("");
        router.push(`/meals/${mealId}`);
    };

    const handleNotificationClick = (notification: NotificationItem) => {
        setNotificationOpen(false);
        setNotifications((prev) => {
            const updated = prev.filter((n) => n.id !== notification.id);
            saveNotifications(updated);
            return updated;
        });
        router.push(notification.href);
    };

    const handleClearAllNotifications = () => {
        setNotifications([]);
        saveNotifications([]);
    };

    const handleLogout = async () => {
        try {
            const { error } = await signOut();

            if (error) {
                toast.error(error.message || "Logout failed");
                return;
            }

            setUserMenuOpen(false);
            setMobileMenuOpen(false);
            setNotifications([]);
            saveNotifications([]);

            // Clear seen-tracking so next login starts fresh
            try {
                localStorage.removeItem(SEEN_PROVIDER_ORDERS_KEY);
                localStorage.removeItem(SEEN_CUSTOMER_STATUS_KEY);
            } catch {
                // ignore
            }
            seenProviderOrders.current = new Set();
            seenCustomerStatuses.current = {};

            toast.success("Logged out successfully!");

            router.replace("/");
            router.refresh();
        } catch {
            toast.error("Something went wrong while logging out");
        }
    };

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Meals", href: "/meals" },
        { name: "Restaurants", href: "/restaurants" },
        { name: "Contact", href: "/contact" },
    ];

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const showNotification = true;
    const notificationCount = notifications.length;

    return (
        <nav
            className={`
                fixed top-0 left-0 right-0 z-50
                py-3 sm:py-4
                transition-all duration-300 ease-in-out
                ${scrolled
                    ? "bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm shadow-sm"
                    : "bg-transparent border-b border-transparent shadow-none"
                }
            `}
        >
            <div className="container mx-auto px-4 lg:px-12 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <div className="bg-orange-500 p-1.5 rounded-full text-white">
                        <UtensilsCrossed size={20} />
                    </div>
                    <span className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                        <span className="text-orange-500">Food</span>elia
                    </span>
                </Link>

                {!isDashboardRoute && (
                    <div className="hidden md:flex items-center gap-6 lg:gap-8">
                        {navLinks.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`
                                        text-sm 2xl:text-lg font-semibold pb-1 border-b-2 transition-colors duration-200
                                        ${active
                                            ? "text-orange-500 border-orange-500"
                                            : "text-gray-900 dark:text-gray-200 border-transparent hover:text-orange-500 dark:hover:text-orange-400"
                                        }
                                    `}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>
                )}

                <div className="flex items-center gap-1 sm:gap-2">
                    <div className="relative hidden lg:block" ref={searchRef}>
                        <form
                            onSubmit={handleSearch}
                            className="flex items-center w-56 xl:w-64 2xl:w-72 h-10 px-3 rounded-full bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-500/10 transition-all duration-200"
                        >
                            <Search size={17} className="text-gray-400 shrink-0" />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => handleSearchChange(e.target.value)}
                                onFocus={() => searchQuery.trim().length > 0 && setSearchOpen(true)}
                                placeholder="Search meals..."
                                aria-label="Search meals"
                                className="w-full min-w-0 bg-transparent outline-none border-none px-2 text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery("");
                                        setSearchOpen(false);
                                    }}
                                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                >
                                    <X size={15} />
                                </button>
                            )}
                        </form>

                        {searchOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden z-50">
                                {searchResults.length === 0 ? (
                                    <div className="p-4 text-sm text-gray-500 text-center">
                                        No meals found
                                    </div>
                                ) : (
                                    <div className="max-h-96 overflow-y-auto">
                                        {searchResults.map((meal) => (
                                            <button
                                                key={meal.id}
                                                type="button"
                                                onClick={() => handleSelectMeal(meal.id)}
                                                className="w-full flex items-center gap-3 p-3 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors text-left"
                                            >
                                                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                                                    {meal.image ? (
                                                        <Image
                                                            src={meal.image}
                                                            alt={meal.name}
                                                            fill
                                                            sizes="48px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <UtensilsCrossed className="w-5 h-5 text-gray-400" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                                        {meal.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 truncate">
                                                        {meal.provider?.restaurantName || "Foodelia"} • ৳{meal.price}
                                                    </p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <button
                        onClick={toggleTheme}
                        disabled={!mounted}
                        aria-label="Toggle theme"
                        title="Toggle theme"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-white/10 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                        {mounted && (
                            theme === "dark" ? (
                                <Sun size={18} className="text-orange-400" />
                            ) : (
                                <Moon size={18} className="text-gray-700 dark:text-gray-300" />
                            )
                        )}
                    </button>

                    {showNotification && (
                        <div className="relative hidden md:block" ref={desktopNotificationRef}>
                            <button
                                type="button"
                                onClick={() => setNotificationOpen(!notificationOpen)}
                                aria-label="Notifications"
                                title="Notifications"
                                className="relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-orange-50 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors cursor-pointer shrink-0"
                            >
                                <Bell size={20} />
                                {notificationCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-gray-950">
                                        {notificationCount > 99 ? "99+" : notificationCount}
                                    </span>
                                )}
                            </button>

                            {notificationOpen && (
                                <div className="absolute right-0 top-full mt-3 w-80 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden z-50">
                                    <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                                            Notifications
                                        </p>
                                    </div>
                                    <NotificationList
                                        notifications={notifications}
                                        onNotificationClick={handleNotificationClick}
                                        onClearAll={handleClearAllNotifications}
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {!isLoading && role === "CUSTOMER" && (
                        <Link
                            href="/cart"
                            aria-label="Shopping cart"
                            title="Shopping cart"
                            className="relative hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-orange-50 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors cursor-pointer shrink-0"
                        >
                            <ShoppingCart size={22} />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-gray-950">
                                    {cartItemCount > 99 ? "99+" : cartItemCount}
                                </span>
                            )}
                        </Link>
                    )}

                    <div className="hidden md:flex items-center gap-2 sm:gap-3">
                        {!isLoading && (
                            user ? (
                                <div className="relative" ref={userMenuRef}>
                                    <button
                                        type="button"
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        aria-expanded={userMenuOpen}
                                        className="flex items-center gap-2 rounded-full border border-gray-200 dark:border-white/15 bg-white/70 dark:bg-white/5 px-3 py-2 hover:border-orange-400 dark:hover:border-orange-400 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-500/15 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-sm">
                                            {userName.charAt(0).toUpperCase()}
                                        </div>
                                        <span className="max-w-28 truncate text-sm font-semibold text-gray-800 dark:text-gray-200">
                                            {userName}
                                        </span>
                                        <ChevronDown
                                            size={16}
                                            className={`text-gray-500 dark:text-gray-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {userMenuOpen && (
                                        <div className="absolute right-0 top-full mt-3 w-56 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl p-2">
                                            <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-800 mb-1">
                                                <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                                    {userName}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {role || "User"}
                                                </p>
                                            </div>

                                            <Link
                                                href={dashboardHref}
                                                onClick={() => setUserMenuOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors"
                                            >
                                                <LayoutDashboard size={17} />
                                                Dashboard
                                            </Link>

                                            {role === "CUSTOMER" && (
                                                <Link
                                                    href="/customer/orders"
                                                    onClick={() => setUserMenuOpen(false)}
                                                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors"
                                                >
                                                    <ListOrdered size={17} />
                                                    My Orders
                                                </Link>
                                            )}

                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                                            >
                                                <LogOut size={17} />
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link
                                        href={
                                            pathname === "/register" || pathname === "/login"
                                                ? "/login"
                                                : `/login?callbackUrl=${encodeURIComponent(pathname)}`
                                        }
                                    >
                                        <Button
                                            variant="outline"
                                            className="text-sm 2xl:text-[16px] rounded-full px-4 sm:px-6 border-gray-200 dark:border-white/20 bg-transparent text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-50 dark:hover:bg-white/10 hover:text-orange-500 hover:border-orange-500 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-colors cursor-pointer"
                                        >
                                            Login
                                        </Button>
                                    </Link>

                                    <Link
                                        href={
                                            pathname === "/login" || pathname === "/register"
                                                ? "/register"
                                                : `/register?callbackUrl=${encodeURIComponent(pathname)}`
                                        }
                                    >
                                        <Button className="text-sm 2xl:text-[16px] rounded-full px-4 sm:px-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold cursor-pointer">
                                            Register
                                        </Button>
                                    </Link>
                                </>
                            )
                        )}
                    </div>

                    <div className="md:hidden flex items-center gap-0.5">
                        {showNotification && (
                            <div className="relative" ref={mobileNotificationRef}>
                                <button
                                    type="button"
                                    onClick={() => setNotificationOpen(!notificationOpen)}
                                    aria-label="Notifications"
                                    title="Notifications"
                                    className="relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-orange-50 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors cursor-pointer shrink-0"
                                >
                                    <Bell size={20} />
                                    {notificationCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-gray-950">
                                            {notificationCount > 99 ? "99+" : notificationCount}
                                        </span>
                                    )}
                                </button>

                                {notificationOpen && (
                                    <div className="absolute -right-16 top-full mt-3 w-[min(20rem,calc(100vw-2rem))] rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl overflow-hidden z-50">
                                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                                                Notifications
                                            </p>
                                        </div>
                                        <NotificationList
                                            notifications={notifications}
                                            onNotificationClick={handleNotificationClick}
                                            onClearAll={handleClearAllNotifications}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        {!isLoading && user && role === "CUSTOMER" && (
                            <Link
                                href="/cart"
                                aria-label="Shopping cart"
                                title="Shopping cart"
                                className="relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-orange-50 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors cursor-pointer shrink-0"
                            >
                                <ShoppingCart size={22} />
                                {cartItemCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white dark:border-gray-950">
                                        {cartItemCount > 99 ? "99+" : cartItemCount}
                                    </span>
                                )}
                            </Link>
                        )}
                    </div>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileMenuOpen}
                        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-800 dark:text-gray-200 transition-colors"
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            <div
                className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 ${mobileMenuOpen
                    ? "max-h-[85vh] opacity-100 visible"
                    : "max-h-0 opacity-0 invisible"
                    }`}
            >
                <div className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 shadow-xl px-5 py-5 space-y-4 max-h-[85vh] overflow-y-auto">
                    <div className="flex flex-col gap-1">
                        <p className="px-4 pb-2 text-[10px] font-bold tracking-[0.16em] uppercase text-gray-400 dark:text-gray-500">
                            Navigation
                        </p>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${isActive(link.href)
                                    ? "bg-orange-50 dark:bg-orange-500/10 text-orange-500"
                                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {!isLoading && user && roleMenus.length > 0 && (
                        <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                            <p className="px-4 pb-2 text-[10px] font-bold tracking-[0.16em] uppercase text-gray-400 dark:text-gray-500">
                                {role} Menu
                            </p>
                            <div className="flex flex-col gap-1">
                                {roleMenus.map((item) => {
                                    const active =
                                        pathname === item.url ||
                                        pathname.startsWith(`${item.url}/`);

                                    return (
                                        <Link
                                            key={item.title}
                                            href={item.url}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${active
                                                ? "bg-orange-500 text-white shadow-sm shadow-orange-500/20"
                                                : "text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500"
                                                }`}
                                        >
                                            <item.icon size={18} />
                                            {item.title}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {!isLoading && (
                        user ? (
                            <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                                <div className="px-4 pb-3">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                                        {userName}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        {role || "User"}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-1">
                                <Link
                                    href={
                                        pathname === "/register" || pathname === "/login"
                                            ? "/login"
                                            : `/login?callbackUrl=${encodeURIComponent(pathname)}`
                                    }
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={
                                        pathname === "/login" || pathname === "/register"
                                            ? "/register"
                                            : `/register?callbackUrl=${encodeURIComponent(pathname)}`
                                    }
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 transition-colors"
                                >
                                    Register
                                </Link>
                            </div>
                        )
                    )}
                </div>
            </div>
        </nav>
    );
}