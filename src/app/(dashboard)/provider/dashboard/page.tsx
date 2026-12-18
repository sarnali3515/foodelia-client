"use client";

import Link from "next/link";
import {
    TrendingUp,
    ShoppingBag,
    DollarSign,
    Clock,
    ChevronRight,
    Package,
    Utensils,
    ArrowUpRight,
    CheckCircle2,
    ChefHat,
    Bike,
    XCircle,
} from "lucide-react";
import { useProviderOrders } from "@/hooks/orders";
import { useProviderMeals } from "@/hooks/meals";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const statusStyles: Record<string, string> = {
    PLACED: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    PREPARING:
        "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    READY: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    DELIVERED:
        "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    CANCELLED: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
};

const statusDotStyles: Record<string, string> = {
    PLACED: "bg-blue-500",
    PREPARING: "bg-orange-500",
    READY: "bg-purple-500",
    DELIVERED: "bg-green-500",
    CANCELLED: "bg-red-500",
};

function formatRelativeTime(dateStr: string) {
    const now = new Date().getTime();
    const then = new Date(dateStr).getTime();
    const diff = now - then;

    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes} min${minutes > 1 ? "s" : ""} ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;

    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;

    return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function ProviderDashboard() {
    const { orders, isLoading: ordersLoading } = useProviderOrders(true);
    const { meals, isLoading: mealsLoading } = useProviderMeals();

    const isLoading = ordersLoading || mealsLoading;

    const totalOrders = orders.length;

    const totalRevenue = orders
        .filter((o) => o.status === "DELIVERED")
        .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

    const pendingOrders = orders.filter(
        (o) =>
            o.status === "PLACED" ||
            o.status === "PREPARING" ||
            o.status === "READY"
    ).length;

    const totalMeals = meals.length;

    const stats = [
        {
            title: "Total Orders",
            value: String(totalOrders),
            icon: ShoppingBag,
            color: "text-blue-500",
            bg: "bg-blue-50 dark:bg-blue-500/10",
        },
        {
            title: "Total Revenue",
            value: `৳${totalRevenue.toLocaleString()}`,
            icon: DollarSign,
            color: "text-green-500",
            bg: "bg-green-50 dark:bg-green-500/10",
        },
        {
            title: "Pending Orders",
            value: String(pendingOrders),
            icon: Clock,
            color: "text-orange-500",
            bg: "bg-orange-50 dark:bg-orange-500/10",
        },
        {
            title: "Total Meals",
            value: String(totalMeals),
            icon: TrendingUp,
            color: "text-purple-500",
            bg: "bg-purple-50 dark:bg-purple-500/10",
        },
    ];

    // Recent orders — latest 5
    const recentOrders = [...orders]
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

    // Order status breakdown
    const statusBreakdown = [
        {
            status: "PLACED",
            label: "Placed",
            count: orders.filter((o) => o.status === "PLACED").length,
            icon: Package,
            barColor: "bg-blue-500",
            textColor: "text-blue-500",
        },
        {
            status: "PREPARING",
            label: "Preparing",
            count: orders.filter((o) => o.status === "PREPARING").length,
            icon: ChefHat,
            barColor: "bg-orange-500",
            textColor: "text-orange-500",
        },
        {
            status: "READY",
            label: "Ready",
            count: orders.filter((o) => o.status === "READY").length,
            icon: Bike,
            barColor: "bg-purple-500",
            textColor: "text-purple-500",
        },
        {
            status: "DELIVERED",
            label: "Delivered",
            count: orders.filter((o) => o.status === "DELIVERED").length,
            icon: CheckCircle2,
            barColor: "bg-green-500",
            textColor: "text-green-500",
        },
        {
            status: "CANCELLED",
            label: "Cancelled",
            count: orders.filter((o) => o.status === "CANCELLED").length,
            icon: XCircle,
            barColor: "bg-red-500",
            textColor: "text-red-500",
        },
    ];

    const maxStatusCount = Math.max(
        ...statusBreakdown.map((s) => s.count),
        1
    );

    // Top selling meals (by quantity across all orders)
    const mealSalesMap = new Map<
        string,
        { name: string; quantity: number; revenue: number }
    >();

    orders.forEach((order) => {
        order.orderItems?.forEach((item) => {
            const key = item.mealId || item.id;
            const existing = mealSalesMap.get(key) || {
                name: item.mealName,
                quantity: 0,
                revenue: 0,
            };
            existing.quantity += item.quantity;
            existing.revenue += Number(item.price || 0) * item.quantity;
            mealSalesMap.set(key, existing);
        });
    });

    const topMeals = Array.from(mealSalesMap.values())
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    const maxMealQuantity = Math.max(...topMeals.map((m) => m.quantity), 1);

    return (
        <div className="w-full min-w-0 space-y-5 sm:space-y-8">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                        Dashboard Overview
                    </h1>
                    <p className="text-sm sm:text-base text-gray-500 mt-2 leading-relaxed">
                        Welcome back! Here&apos;s what&apos;s happening with your
                        restaurant.
                    </p>
                </div>

                <Link href="/provider/orders">
                    <Button className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10 px-5 shadow-sm">
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        View All Orders
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                {isLoading
                    ? [...Array(4)].map((_, i) => (
                        <div
                            key={i}
                            className="min-w-0 bg-white dark:bg-gray-900 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
                        >
                            <Skeleton className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl mb-3" />
                            <Skeleton className="h-3 w-20 mb-2" />
                            <Skeleton className="h-6 w-16" />
                        </div>
                    ))
                    : stats.map((stat, i) => (
                        <div
                            key={i}
                            className="min-w-0 bg-white dark:bg-gray-900 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col min-[400px]:flex-row items-start min-[400px]:items-center gap-3 sm:gap-4"
                        >
                            <div
                                className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 shrink-0 rounded-xl sm:rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}
                            >
                                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-[11px] sm:text-sm font-bold text-gray-500 leading-snug">
                                    {stat.title}
                                </p>
                                <h3 className="text-lg sm:text-2xl font-black text-gray-950 dark:text-white mt-1 wrap-break-word">
                                    {stat.value}
                                </h3>
                            </div>
                        </div>
                    ))}
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 sm:gap-6">
                {/* Recent Orders */}
                <div className="xl:col-span-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-gray-100 dark:border-gray-800">
                        <div>
                            <h2 className="text-base sm:text-lg font-black text-gray-900 dark:text-white">
                                Recent Orders
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Your latest incoming orders
                            </p>
                        </div>

                        <Link
                            href="/provider/orders"
                            className="flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                        >
                            View All
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {isLoading ? (
                        <div className="p-5 space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <Skeleton className="w-10 h-10 rounded-lg" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-4 w-40" />
                                        <Skeleton className="h-3 w-56" />
                                    </div>
                                    <Skeleton className="h-4 w-16" />
                                </div>
                            ))}
                        </div>
                    ) : recentOrders.length === 0 ? (
                        <div className="py-12 text-center">
                            <ShoppingBag className="w-10 h-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                No orders yet
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                                New orders will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            {recentOrders.map((order) => {
                                const itemsSummary = order.orderItems
                                    ?.map((i) => `${i.quantity}x ${i.mealName}`)
                                    .join(", ");

                                const statusClass =
                                    statusStyles[order.status] ||
                                    statusStyles.PLACED;
                                const dotClass =
                                    statusDotStyles[order.status] ||
                                    statusDotStyles.PLACED;

                                return (
                                    <div
                                        key={order.id}
                                        className="px-5 sm:px-6 py-4 hover:bg-gray-50/70 dark:hover:bg-white/2 transition-colors"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                            <div className="flex items-start gap-3 min-w-0">
                                                <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                                    <ShoppingBag className="w-5 h-5 text-orange-500" />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                                                        {order.customer?.name ||
                                                            "Customer"}
                                                    </h3>

                                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                                                        {itemsSummary || "Items"}
                                                    </p>

                                                    <div className="flex flex-wrap items-center gap-3 mt-2">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md ${statusClass}`}
                                                        >
                                                            <span
                                                                className={`w-1.5 h-1.5 rounded-full ${dotClass}`}
                                                            />
                                                            {order.status}
                                                        </span>

                                                        <span className="flex items-center gap-1 text-xs text-gray-400">
                                                            <Clock className="w-3.5 h-3.5" />
                                                            {formatRelativeTime(
                                                                order.createdAt
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pl-13 sm:pl-0">
                                                <p className="text-base font-bold text-gray-900 dark:text-white">
                                                    ৳{order.totalAmount}
                                                </p>

                                                <Link
                                                    href={`/provider/orders/${order.id}`}
                                                >
                                                    <button className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1 transition-colors">
                                                        View Details
                                                        <ChevronRight className="w-3.5 h-3.5" />
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Right sidebar */}
                <div className="space-y-5 sm:space-y-6">
                    {/* Order Status Breakdown */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl shadow-sm p-5 sm:p-6">
                        <div className="mb-5">
                            <h2 className="text-base sm:text-lg font-black text-gray-900 dark:text-white">
                                Order Status
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Breakdown of all orders
                            </p>
                        </div>

                        {isLoading ? (
                            <div className="space-y-3">
                                {[...Array(5)].map((_, i) => (
                                    <Skeleton key={i} className="h-10" />
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {statusBreakdown.map((item) => (
                                    <div key={item.status}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <div className="flex items-center gap-2">
                                                <item.icon
                                                    className={`w-4 h-4 ${item.textColor}`}
                                                />
                                                <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <span className="text-sm font-black text-gray-900 dark:text-white tabular-nums">
                                                {item.count}
                                            </span>
                                        </div>

                                        <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${item.barColor} rounded-full transition-all duration-500`}
                                                style={{
                                                    width: `${(item.count /
                                                            maxStatusCount) *
                                                        100
                                                        }%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Top Selling Meals */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl sm:rounded-2xl shadow-sm p-5 sm:p-6">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-base sm:text-lg font-black text-gray-900 dark:text-white">
                                    Top Selling Meals
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Most ordered items
                                </p>
                            </div>

                            <Link
                                href="/provider/menu"
                                className="text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                            >
                                Manage
                            </Link>
                        </div>

                        {isLoading ? (
                            <div className="space-y-3">
                                {[...Array(4)].map((_, i) => (
                                    <Skeleton key={i} className="h-12" />
                                ))}
                            </div>
                        ) : topMeals.length === 0 ? (
                            <div className="py-8 text-center">
                                <Utensils className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    No sales data yet
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {topMeals.map((meal, index) => (
                                    <div key={meal.name + index}>
                                        <div className="flex items-center justify-between mb-1.5">
                                            <div className="flex items-center gap-2 min-w-0">
                                                <span className="w-5 h-5 rounded-md bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-[10px] font-black flex items-center justify-center shrink-0">
                                                    {index + 1}
                                                </span>
                                                <span className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate">
                                                    {meal.name}
                                                </span>
                                            </div>
                                            <span className="text-xs font-black text-gray-900 dark:text-white tabular-nums whitespace-nowrap">
                                                {meal.quantity}x
                                            </span>
                                        </div>

                                        <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-orange-500 rounded-full transition-all duration-500"
                                                style={{
                                                    width: `${(meal.quantity /
                                                            maxMealQuantity) *
                                                        100
                                                        }%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}