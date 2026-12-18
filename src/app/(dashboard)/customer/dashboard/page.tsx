"use client";

import Link from "next/link";
import {
    ShoppingBag,
    Clock,
    MapPin,
    ChevronRight,
    Utensils,
    Wallet,
    ArrowUpRight,
    ArrowRight,
    Headset,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrders } from "@/hooks/orders";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";

const statusStyles: Record<string, string> = {
    PLACED: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    PREPARING: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    READY: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    DELIVERED: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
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

export default function CustomerDashboard() {
    const { user } = useAuth();
    const { orders, isLoading } = useOrders(true);

    const totalOrders = orders.length;
    const totalSpent = orders
        .filter((o) => o.status === "DELIVERED")
        .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    const activeOrders = orders.filter(
        (o) =>
            o.status === "PLACED" ||
            o.status === "PREPARING" ||
            o.status === "READY"
    ).length;

    const recentOrders = [...orders]
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        )
        .slice(0, 3);

    const stats = [
        {
            title: "Total Orders",
            value: String(totalOrders),
            description: "Orders placed",
            icon: ShoppingBag,
            iconStyle:
                "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
        },
        {
            title: "Total Spent",
            value: `৳${totalSpent.toLocaleString()}`,
            description: "Lifetime spending",
            icon: Wallet,
            iconStyle:
                "bg-blue-50 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400",
        },
        {
            title: "Active Orders",
            value: String(activeOrders),
            description: "Currently processing",
            icon: Clock,
            iconStyle:
                "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
        },
    ];

    const lastAddress = recentOrders.find((o) => o.deliveryAddress)?.deliveryAddress;

    return (
        <div className="max-w-7xl mx-auto space-y-7">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                        Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}!
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Here&apos;s an overview of your orders and activity.
                    </p>
                </div>

                <Link href="/meals">
                    <Button className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold h-10 px-5 shadow-sm">
                        <Utensils className="w-4 h-4 mr-2" />
                        Explore Meals
                    </Button>
                </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {isLoading
                    ? [...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm"
                        >
                            <Skeleton className="h-4 w-24 mb-3" />
                            <Skeleton className="h-8 w-32 mb-2" />
                            <Skeleton className="h-3 w-28" />
                        </div>
                    ))
                    : stats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                        {stat.title}
                                    </p>
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                                        {stat.value}
                                    </h2>
                                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                        {stat.description}
                                    </p>
                                </div>

                                <div
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.iconStyle}`}
                                >
                                    <stat.icon className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Recent Orders */}
                <div className="xl:col-span-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-gray-100 dark:border-gray-800">
                        <div>
                            <h2 className="text-base font-bold text-gray-900 dark:text-white">
                                Recent Orders
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                Track your latest food orders
                            </p>
                        </div>

                        <Link
                            href="/customer/orders"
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
                                    <Skeleton className="w-11 h-11 rounded-lg" />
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
                                Your recent orders will appear here.
                            </p>
                            <Link href="/meals">
                                <Button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg">
                                    Explore Meals
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            {recentOrders.map((order) => {
                                const restaurantName =
                                    order.orderItems?.[0]?.meal?.provider
                                        ?.restaurantName ||
                                    order.provider?.restaurantName ||
                                    "Restaurant";

                                const itemsSummary = order.orderItems
                                    ?.map(
                                        (i) => `${i.quantity}x ${i.mealName}`
                                    )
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
                                        className="px-5 sm:px-6 py-5 hover:bg-gray-50/70 dark:hover:bg-white/2 transition-colors"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div className="flex items-start gap-3.5 min-w-0">
                                                <div className="w-11 h-11 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                                    <ShoppingBag className="w-5 h-5 text-orange-500" />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                                                        {restaurantName}
                                                    </h3>

                                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                                                        {itemsSummary || "Items"}
                                                    </p>

                                                    <div className="flex flex-wrap items-center gap-3 mt-2.5">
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

                                            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 pl-14.5 sm:pl-0">
                                                <p className="text-base font-bold text-gray-900 dark:text-white">
                                                    ৳{order.totalAmount}
                                                </p>

                                                <Link
                                                    href={`/customer/orders/${order.id}`}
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

                {/* Right Sidebar */}
                <div className="space-y-5">
                    {/* Delivery Address */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-base font-bold text-gray-900 dark:text-white">
                                    Delivery Address
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Your last used location
                                </p>
                            </div>

                            <div className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">
                                <MapPin className="w-4 h-4 text-orange-500" />
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    Home
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                                    {isLoading ? (
                                        <Skeleton className="h-3 w-48 inline-block" />
                                    ) : lastAddress ? (
                                        lastAddress
                                    ) : (
                                        "No address saved yet"
                                    )}
                                </p>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 dark:border-gray-800 mt-5 pt-4">
                            <Link
                                href="/customer/orders"
                                className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                            >
                                View Orders
                            </Link>
                        </div>
                    </div>

                    {/* Help & Support */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                                <Headset className="w-5 h-5 text-blue-500" />
                            </div>

                            <div>
                                <h2 className="text-sm font-bold text-gray-900 dark:text-white">
                                    Need Assistance?
                                </h2>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                    We&apos;re here to help.
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                            Have questions about an order? Get in touch with our
                            support team.
                        </p>

                        <Link href="/contact">
                            <Button
                                variant="outline"
                                className="w-full rounded-lg border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:text-orange-500 hover:border-orange-500 dark:hover:border-orange-500 font-semibold"
                            >
                                <Headset className="w-4 h-4 mr-2" />
                                Contact Support
                                <ArrowRight className="w-4 h-4 ml-auto" />
                            </Button>
                        </Link>
                    </div>

                    {/* Quick Action */}
                    <Link
                        href="/meals"
                        className="flex items-center justify-between gap-3 p-4 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 group hover:border-orange-300 dark:hover:border-orange-500/40 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-white dark:bg-gray-900 flex items-center justify-center">
                                <Utensils className="w-5 h-5 text-orange-500" />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    Hungry Again?
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                    Discover something delicious
                                </p>
                            </div>
                        </div>

                        <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                </div>
            </div>
        </div>
    );
}