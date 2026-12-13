"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
    Clock,
    CheckCircle2,
    Package,
    Truck,
    XCircle,
    Store,
    CalendarDays,
    ShoppingBag,
    ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { useCancelOrder } from "@/hooks/orders";
import { useSWRConfig } from "swr";

interface OrderItem {
    id: string;
    mealName: string;
    quantity: number;
    price?: number;
    meal?: {
        id: string;
        name: string;
        price: number;
        image?: string;
        provider?: {
            restaurantName: string;
        };
    };
}

interface OrderCardProps {
    order: {
        id: string;
        totalAmount: number;
        status: "PLACED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
        createdAt: string;
        orderItems: OrderItem[];
    };
}

export function OrderCard({ order }: OrderCardProps) {
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const { cancelOrder, isCancelling } = useCancelOrder(order.id);
    const { mutate } = useSWRConfig();

    const restaurantName = order.orderItems[0]?.meal?.provider?.restaurantName || "Restaurant";

    const getStatusConfig = (status: string) => {
        switch (status) {
            case "PLACED":
                return {
                    color: "text-blue-800 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-500/10 dark:border-blue-500/20",
                    dot: "bg-blue-500",
                    icon: Clock,
                    label: "Order Placed",
                };
            case "PREPARING":
                return {
                    color: "text-orange-800 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-500/10 dark:border-orange-500/20",
                    dot: "bg-orange-500",
                    icon: Package,
                    label: "Preparing",
                };
            case "READY":
                return {
                    color: "text-purple-800 bg-purple-50 border-purple-200 dark:text-purple-400 dark:bg-purple-500/10 dark:border-purple-500/20",
                    dot: "bg-purple-500",
                    icon: CheckCircle2,
                    label: "Ready for Delivery",
                };
            case "DELIVERED":
                return {
                    color: "text-green-800 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-500/10 dark:border-green-500/20",
                    dot: "bg-green-500",
                    icon: Truck,
                    label: "Delivered",
                };
            case "CANCELLED":
                return {
                    color: "text-red-800 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-500/10 dark:border-red-500/20",
                    dot: "bg-red-500",
                    icon: XCircle,
                    label: "Cancelled",
                };
            default:
                return {
                    color: "text-gray-700 bg-gray-100 border-gray-200 dark:text-gray-400 dark:bg-gray-500/10 dark:border-gray-500/20",
                    dot: "bg-gray-500",
                    icon: Clock,
                    label: status,
                };
        }
    };

    const statusConfig = getStatusConfig(order.status);
    const StatusIcon = statusConfig.icon;

    const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const orderTime = new Date(order.createdAt).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const handleCancelOrder = async () => {
        try {
            await cancelOrder();
            toast.success(`Order #${order.id.slice(-6).toUpperCase()} has been cancelled.`);
            mutate("/orders");
            setIsCancelModalOpen(false);
        } catch (error: any) {
            toast.error(error.message || "Failed to cancel order");
        }
    };

    return (
        <>
            <div className="group min-w-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-orange-200 dark:hover:border-orange-500/30 transition-all duration-300">
                <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/80 dark:bg-white/2">
                    <div className="flex flex-col min-[400px]:flex-row min-[400px]:items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                <ShoppingBag className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    Order ID
                                </p>
                                <p className="text-sm sm:text-base font-extrabold text-gray-950 dark:text-white mt-0.5">
                                    #{order.id.slice(-6).toUpperCase()}
                                </p>
                            </div>
                        </div>
                        <div className={`inline-flex self-start min-[400px]:self-auto items-center gap-2 px-3 py-2 rounded-lg border text-xs font-bold ${statusConfig.color}`}>
                            <span className={`w-2 h-2 rounded-full shrink-0 ${statusConfig.dot}`} />
                            <StatusIcon className="w-4 h-4 shrink-0" />
                            {statusConfig.label}
                        </div>
                    </div>
                </div>

                <div className="p-4 sm:p-6">
                    <div className="flex items-start gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                            <Store className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                                Restaurant
                            </p>
                            <h3 className="text-base sm:text-lg font-extrabold text-gray-950 dark:text-white wrap-break-word">
                                {restaurantName}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-xs font-medium text-gray-600 dark:text-gray-400">
                                <span className="flex items-center gap-1.5">
                                    <CalendarDays className="w-3.5 h-3.5" />
                                    {orderDate}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5" />
                                    {orderTime}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 p-3.5 sm:p-4">
                        <div className="flex items-center justify-between gap-2 mb-4">
                            <p className="text-sm font-extrabold text-gray-900 dark:text-white">
                                Order Summary
                            </p>
                            <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-2.5 py-1 rounded-lg shrink-0">
                                {order.orderItems.length} {order.orderItems.length === 1 ? "item" : "items"}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {order.orderItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0 flex-1">
                                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shrink-0">
                                            {item.meal?.image ? (
                                                <Image
                                                    src={item.meal.image}
                                                    alt={item.mealName}
                                                    fill
                                                    sizes="40px"
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Package className="w-4 h-4 text-gray-400" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[10px] font-extrabold text-orange-600 bg-orange-50 dark:bg-orange-500/10 dark:text-orange-400 px-1.5 py-0.5 rounded shrink-0">
                                                    {item.quantity}x
                                                </span>
                                                <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 leading-5 wrap-break-word min-w-0">
                                                    {item.mealName}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex items-center justify-between gap-3 mb-4 sm:hidden">
                            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Total Amount
                            </p>
                            <p className="text-xl font-extrabold text-gray-950 dark:text-white">
                                ৳{order.totalAmount.toLocaleString("en-BD")}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                            <div className="hidden sm:block">
                                <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                                    Total Amount
                                </p>
                                <p className="text-2xl font-extrabold text-gray-950 dark:text-white">
                                    ৳{order.totalAmount.toLocaleString("en-BD")}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                {order.status === "PLACED" && (
                                    <Button
                                        type="button"
                                        onClick={() => setIsCancelModalOpen(true)}
                                        variant="outline"
                                        className="flex-1 sm:flex-none h-11 px-3 sm:px-4 rounded-xl text-xs font-bold border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-500/30 dark:hover:bg-red-500/10"
                                    >
                                        <XCircle className="w-4 h-4 mr-1.5 shrink-0" />
                                        Cancel
                                    </Button>
                                )}
                                <Link href={`/customer/orders/${order.id}`} className="flex-1 sm:flex-none">
                                    <Button className="w-full h-11 px-3 sm:px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-sm shadow-orange-500/20">
                                        View Details
                                        <ArrowUpRight className="w-4 h-4 ml-1.5 sm:ml-2 shrink-0" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Dialog open={isCancelModalOpen} onOpenChange={setIsCancelModalOpen}>
                <DialogContent className="sm:max-w-112.5 p-5 sm:p-6 rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
                            <XCircle className="w-5 h-5 text-red-500" />
                            Cancel Order
                        </DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-6">
                            Are you sure you want to cancel this order from{" "}
                            <span className="font-extrabold text-gray-950 dark:text-white">
                                {restaurantName}
                            </span>
                            ? This action cannot be undone.
                        </p>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-3 flex-row">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setIsCancelModalOpen(false)}
                            className="flex-1 h-11 rounded-xl font-bold text-gray-700 dark:text-gray-200"
                        >
                            No, Keep It
                        </Button>
                        <Button
                            type="button"
                            onClick={handleCancelOrder}
                            disabled={isCancelling}
                            className="flex-1 h-11 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold disabled:opacity-50"
                        >
                            {isCancelling ? "Cancelling..." : "Yes, Cancel"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}