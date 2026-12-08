"use client";

import { Users, ShoppingCart, Utensils, DollarSign } from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { title: "Total Users", value: "1,248", icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
        { title: "Total Orders", value: "3,560", icon: ShoppingCart, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-500/10" },
        { title: "Total Meals", value: "450", icon: Utensils, color: "text-green-500", bg: "bg-green-50 dark:bg-green-500/10" },
        { title: "Total Revenue", value: "৳1.2M", icon: DollarSign, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-500/10" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black text-gray-950 dark:text-white">Admin Dashboard</h1>
                <p className="text-gray-500 mt-2">Platform overview and statistics.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-500">{stat.title}</p>
                            <h3 className="text-2xl font-black text-gray-950 dark:text-white">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}