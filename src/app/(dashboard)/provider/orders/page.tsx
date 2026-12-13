"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useProviderOrders } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProviderOrdersPage() {
    const { orders, isLoading } = useProviderOrders();

    const getStatusColor = (status: string) => {
        switch (status) {
            case "PLACED": return "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400";
            case "PREPARING": return "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400";
            case "READY": return "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400";
            case "DELIVERED": return "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400";
            case "CANCELLED": return "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    if (isLoading) {
        return (
            <div className="w-full min-w-0 space-y-5">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-32 rounded-2xl" />
                <Skeleton className="h-32 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-5 sm:space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                    Incoming Orders
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-1">
                    Manage and update your order statuses.
                </p>
            </div>

            <div className="grid gap-3 sm:gap-4">
                {orders.length === 0 ? (
                    <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                        <p className="text-gray-500">No incoming orders yet.</p>
                    </div>
                ) : (
                    orders.map((order) => {
                        const customerName = order.customer?.name || "Customer";
                        return (
                            <div
                                key={order.id}
                                className="min-w-0 bg-white dark:bg-gray-900 p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs sm:text-sm font-bold text-orange-500">
                                        #{order.id.slice(-6).toUpperCase()}
                                    </p>

                                    <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-white mt-1">
                                        Customer: {customerName}
                                    </h3>

                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-gray-500 text-xs sm:text-sm mt-1">
                                        <span>Total: ৳{order.totalAmount}</span>
                                        <span className="text-gray-300 dark:text-gray-700">•</span>
                                        <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                                    <span className={`px-3 py-2 rounded-lg text-[10px] sm:text-xs font-bold shrink-0 ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>

                                    <Link href={`/provider/orders/${order.id}`} className="flex-1 sm:flex-none">
                                        <Button className="w-full sm:w-auto h-10 rounded-full font-bold text-xs sm:text-sm border border-orange-500 bg-transparent text-orange-500 hover:text-white hover:bg-orange-500 cursor-pointer">
                                            <Eye className="w-4 h-4 mr-1.5" />
                                            View Order
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}