
"use client";

import { useState } from "react";
import { OrderCard } from "@/components/customer-orders/OrderCard";
import {
    ShoppingBag,
    Search,
    PackageCheck,
    Clock,
    CheckCircle2,
    XCircle,
    Utensils,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type OrderStatus =
    | "PLACED"
    | "PREPARING"
    | "READY"
    | "DELIVERED"
    | "CANCELLED";

interface Order {
    id: string;
    totalAmount: number;
    status: OrderStatus;
    createdAt: string;
    provider: {
        restaurantName: string;
    };
    orderItems: {
        id: string;
        mealName: string;
        quantity: number;
    }[];
}

const dummyOrders: Order[] = [
    {
        id: "order_123456789",
        totalAmount: 750,
        status: "PLACED",
        createdAt: "2026-12-07T10:30:00",
        provider: {
            restaurantName: "Kacchi Bhai",
        },
        orderItems: [
            { id: "1", mealName: "Special Chicken Kacchi", quantity: 2 },
            { id: "2", mealName: "Borhani", quantity: 1 },
        ],
    },
    {
        id: "order_987654321",
        totalAmount: 450,
        status: "DELIVERED",
        createdAt: "2026-12-06T15:30:00",
        provider: {
            restaurantName: "Burger King",
        },
        orderItems: [
            { id: "3", mealName: "Double Beef Burger", quantity: 1 },
        ],
    },
];

const tabs = [
    { id: "ALL", label: "All Orders", icon: ShoppingBag },
    { id: "ONGOING", label: "Ongoing", icon: Clock },
    { id: "COMPLETED", label: "Completed", icon: CheckCircle2 },
    { id: "CANCELLED", label: "Cancelled", icon: XCircle },
];

export default function CustomerOrdersPage() {
    const [activeTab, setActiveTab] = useState("ALL");

    const filteredOrders = dummyOrders.filter((order) => {
        if (activeTab === "ALL") return true;

        if (activeTab === "ONGOING") {
            return ["PLACED", "PREPARING", "READY"].includes(order.status);
        }

        if (activeTab === "COMPLETED") {
            return order.status === "DELIVERED";
        }

        if (activeTab === "CANCELLED") {
            return order.status === "CANCELLED";
        }

        return true;
    });

    const getTabCount = (tabId: string) => {
        if (tabId === "ALL") return dummyOrders.length;

        if (tabId === "ONGOING") {
            return dummyOrders.filter((order) =>
                ["PLACED", "PREPARING", "READY"].includes(order.status)
            ).length;
        }

        if (tabId === "COMPLETED") {
            return dummyOrders.filter((order) => order.status === "DELIVERED").length;
        }

        return dummyOrders.filter((order) => order.status === "CANCELLED").length;
    };

    return (
        <div className="max-w-7xl mx-auto space-y-7">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>

                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        My Orders
                    </h1>


                </div>

                <Link href="/meals">
                    <Button className="h-10 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5">
                        <Utensils className="w-4 h-4 mr-2" />
                        Explore Meals
                    </Button>
                </Link>
            </div>


            {/* Filter Section */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-xl p-3 sm:p-4 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.id;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${active
                                        ? "bg-orange-500 text-white shadow-sm shadow-orange-500/20"
                                        : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {tab.label}
                                    <span className={`text-[10px] min-w-5 h-5 px-1 rounded-md flex items-center justify-center ${active
                                        ? "bg-white/20 text-white"
                                        : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                                        }`}>
                                        {getTabCount(tab.id)}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800/70 border border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 shrink-0">
                        <Search className="w-4 h-4" />
                        <span>{filteredOrders.length} orders found</span>
                    </div>
                </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-16 px-5 text-center shadow-sm">
                        <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-5">
                            <ShoppingBag className="w-7 h-7 text-gray-400" />
                        </div>

                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                            No orders found
                        </h2>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-sm mx-auto">
                            There are no orders in this category yet. Explore our meals and place your first order.
                        </p>

                        <Link href="/meals">
                            <Button className="mt-6 h-10 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5">
                                Explore Meals
                            </Button>
                        </Link>
                    </div>
                ) : (
                    filteredOrders.map((order) => (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
