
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
    PackageCheck,
    Headset,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Demo data
const recentOrders = [
    {
        id: "ORD-98765",
        restaurant: "Kacchi Bhai",
        items: "2x Mutton Kacchi, 1x Borhani",
        total: 750,
        status: "PREPARING",
        time: "15 mins ago",
        address: "Dhanmondi, Dhaka",
    },
    {
        id: "ORD-54321",
        restaurant: "Burger King",
        items: "1x Double Beef Burger",
        total: 450,
        status: "DELIVERED",
        time: "2 days ago",
        address: "Gulshan, Dhaka",
    },
];

const stats = [
    {
        title: "Total Orders",
        value: "24",
        description: "Orders placed",
        icon: ShoppingBag,
        iconStyle: "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400",
    },
    {
        title: "Total Spent",
        value: "৳12,450",
        description: "Lifetime spending",
        icon: Wallet,
        iconStyle: "bg-blue-50 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
        title: "Active Orders",
        value: "1",
        description: "Currently processing",
        icon: Clock,
        iconStyle: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    },
];

export default function CustomerDashboard() {
    return (
        <div className="max-w-7xl mx-auto space-y-7">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                        Welcome back, Niha!
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Here's an overview of your orders and activity.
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
                {stats.map((stat) => (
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

                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.iconStyle}`}>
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

                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {recentOrders.map((order) => (
                            <div
                                key={order.id}
                                className="px-5 sm:px-6 py-5 hover:bg-gray-50/70 dark:hover:bg-white/[0.02] transition-colors"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                                    <div className="flex items-start gap-3.5 min-w-0">
                                        <div className="w-11 h-11 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                            <ShoppingBag className="w-5 h-5 text-orange-500" />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="font-semibold text-sm text-gray-900 dark:text-white">
                                                {order.restaurant}
                                            </h3>

                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                                                {order.items}
                                            </p>

                                            <div className="flex flex-wrap items-center gap-3 mt-2.5">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md ${order.status === "PREPARING"
                                                        ? "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400"
                                                        : "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                                                        }`}
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full ${order.status === "PREPARING"
                                                        ? "bg-orange-500"
                                                        : "bg-green-500"
                                                        }`} />
                                                    {order.status}
                                                </span>

                                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {order.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 pl-[58px] sm:pl-0">
                                        <p className="text-base font-bold text-gray-900 dark:text-white">
                                            ৳{order.total}
                                        </p>

                                        <Link href={`/customer/orders/${order.id}`}>
                                            <button className="text-xs font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1 transition-colors">
                                                View Details
                                                <ChevronRight className="w-3.5 h-3.5" />
                                            </button>
                                        </Link>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>

                    {recentOrders.length === 0 && (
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
                                    Your saved location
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
                                    House 12, Road 5, Dhanmondi, Dhaka 1205
                                </p>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 dark:border-gray-800 mt-5 pt-4">
                            <button className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors">
                                Manage Address
                            </button>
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
                                    We're here to help.
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                            Have questions about an order? Get in touch with our support team.
                        </p>

                        <Button
                            variant="outline"
                            className="w-full rounded-lg border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:text-orange-500 hover:border-orange-500 dark:hover:border-orange-500 font-semibold"
                        >
                            <Headset className="w-4 h-4 mr-2" />
                            Contact Support
                            <ArrowRight className="w-4 h-4 ml-auto" />
                        </Button>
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
