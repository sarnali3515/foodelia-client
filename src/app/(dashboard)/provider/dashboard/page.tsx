
"use client";

import { TrendingUp, ShoppingBag, DollarSign, Clock } from "lucide-react";

export default function ProviderDashboard() {
    const stats = [
        {
            title: "Total Orders",
            value: "124",
            icon: ShoppingBag,
            color: "text-blue-500",
            bg: "bg-blue-50 dark:bg-blue-500/10",
        },
        {
            title: "Total Revenue",
            value: "৳15,400",
            icon: DollarSign,
            color: "text-green-500",
            bg: "bg-green-50 dark:bg-green-500/10",
        },
        {
            title: "Pending Orders",
            value: "3",
            icon: Clock,
            color: "text-orange-500",
            bg: "bg-orange-50 dark:bg-orange-500/10",
        },
        {
            title: "Total Meals",
            value: "25",
            icon: TrendingUp,
            color: "text-purple-500",
            bg: "bg-purple-50 dark:bg-purple-500/10",
        },
    ];

    return (
        <div className="w-full min-w-0 space-y-5 sm:space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                    Dashboard Overview
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-2 leading-relaxed">
                    Welcome back! Here's what's happening with your restaurant.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                {stats.map((stat, i) => (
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
        </div>
    );
}
