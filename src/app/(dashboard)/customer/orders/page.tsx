
"use client";

import { useEffect, useRef, useState } from "react";
import { OrderCard } from "@/components/customer-orders/OrderCard";
import {
    ShoppingBag,
    Search,
    Clock,
    CheckCircle2,
    XCircle,
    Utensils,
    ChevronLeft,
    ChevronRight,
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
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const tabsContainerRef = useRef<HTMLDivElement>(null);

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

    const updateScrollButtons = () => {
        const container = tabsContainerRef.current;

        if (!container) return;

        setCanScrollLeft(container.scrollLeft > 5);
        setCanScrollRight(
            container.scrollLeft + container.clientWidth < container.scrollWidth - 5
        );
    };

    const scrollTabs = (direction: "left" | "right") => {
        const container = tabsContainerRef.current;

        if (!container) return;

        container.scrollBy({
            left: direction === "left" ? -180 : 180,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        const container = tabsContainerRef.current;

        if (!container) return;

        updateScrollButtons();

        container.addEventListener("scroll", updateScrollButtons);
        window.addEventListener("resize", updateScrollButtons);

        return () => {
            container.removeEventListener("scroll", updateScrollButtons);
            window.removeEventListener("resize", updateScrollButtons);
        };
    }, []);

    return (
        <div className="w-full min-w-0 max-w-7xl mx-auto space-y-6 sm:space-y-8">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white">
                        My Orders
                    </h1>

                    <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed">
                        Track your orders and check their latest status.
                    </p>
                </div>

                <Link href="/meals" className="w-full sm:w-auto shrink-0">
                    <Button className="w-full sm:w-auto h-11 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 shadow-sm shadow-orange-500/15">
                        <Utensils className="w-4 h-4 mr-2" />
                        Explore Meals
                    </Button>
                </Link>
            </div>

            {/* Filter Section */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-3 sm:p-5 shadow-sm">
                <div className="flex flex-col gap-4">

                    {/* Tabs */}
                    <div className="relative flex items-center min-w-0">

                        {canScrollLeft && (
                            <button
                                type="button"
                                onClick={() => scrollTabs("left")}
                                aria-label="Scroll tabs left"
                                className="sm:hidden shrink-0 w-7 h-10 flex items-center justify-center text-orange-600 hover:text-orange-700 transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                        )}

                        <div
                            ref={tabsContainerRef}
                            className="flex flex-1 min-w-0 items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth px-1 pb-1"
                        >
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                const active = activeTab === tab.id;

                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`inline-flex shrink-0 items-center gap-1.5 sm:gap-2 px-3.5 py-2.5 sm:px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${active
                                                ? "bg-orange-500 text-white shadow-sm shadow-orange-500/20"
                                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                            }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />

                                        {tab.label}

                                        <span
                                            className={`text-[10px] min-w-5 h-5 px-1 rounded-md flex items-center justify-center font-bold ${active
                                                    ? "bg-white/20 text-white"
                                                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                                                }`}
                                        >
                                            {getTabCount(tab.id)}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {canScrollRight && (
                            <button
                                type="button"
                                onClick={() => scrollTabs("right")}
                                aria-label="Scroll tabs right"
                                className="sm:hidden shrink-0 w-7 h-10 flex items-center justify-center text-orange-600 hover:text-orange-700 transition-colors"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {/* Result Count */}
                    <div className="flex items-center justify-between sm:justify-end pt-3 border-t border-gray-100 dark:border-gray-800">
                        <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
                            Showing {filteredOrders.length} {filteredOrders.length === 1 ? "order" : "orders"}
                        </span>

                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300">
                            <Search className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                            {filteredOrders.length} found
                        </div>
                    </div>
                </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
                {filteredOrders.length === 0 ? (
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl py-12 sm:py-16 px-5 text-center shadow-sm">
                        <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center mx-auto mb-5">
                            <ShoppingBag className="w-7 h-7 text-orange-500" />
                        </div>

                        <h2 className="text-lg sm:text-xl font-extrabold text-gray-950 dark:text-white">
                            No orders found
                        </h2>

                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-sm mx-auto leading-6">
                            There are no orders in this category yet. Explore our meals and place your first order.
                        </p>

                        <Link href="/meals">
                            <Button className="mt-6 h-11 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold px-5">
                                <Utensils className="w-4 h-4 mr-2" />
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
