"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, MapPin, Phone, User, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProviderOrderById, useUpdateOrderStatus } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useSWRConfig } from "swr";

export default function ProviderOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const { order, isLoading, isError, mutate } = useProviderOrderById(resolvedParams.id);
    const { updateStatus, isUpdating } = useUpdateOrderStatus();
    const { mutate: globalMutate } = useSWRConfig();

    const handleUpdateStatus = async (newStatus: string) => {
        if (!order) return;
        try {
            await updateStatus({ orderId: order.id, status: newStatus });
            toast.success(`Order status updated to ${newStatus}`);
            mutate();
            globalMutate("/provider/orders");
        } catch (error: any) {
            toast.error(error.message || "Failed to update status");
        }
    };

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
            <div className="w-full max-w-5xl mx-auto space-y-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-40 rounded-2xl" />
                <Skeleton className="h-64 rounded-2xl" />
            </div>
        );
    }

    if (isError || !order) {
        return (
            <div className="w-full max-w-5xl mx-auto text-center py-32">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order not found</h2>
                <Link href="/provider/orders">
                    <Button className="mt-4 rounded-full">Back to Orders</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="w-full min-w-0 space-y-6 max-w-5xl mx-auto">
            <Link href="/provider/orders" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Orders
            </Link>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                            Order #{order.id.slice(-6).toUpperCase()}
                        </h1>
                        <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold ${getStatusColor(order.status)}`}>
                            {order.status}
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {new Date(order.createdAt).toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5">
                            <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <Package className="w-5 h-5 text-orange-500" />
                                Order Items
                            </h2>
                        </div>
                        <div className="p-5 space-y-4">
                            {order.orderItems.map((item) => {
                                const itemPrice = item.meal?.price ?? item.price ?? 0;
                                return (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between gap-4 p-3 rounded-xl bg-gray-50/50 dark:bg-white/[0.02] border border-gray-100 dark:border-gray-800/50 hover:border-orange-200 dark:hover:border-orange-500/30 transition-colors"
                                    >
                                        {/* Left: Image & Details */}
                                        <div className="flex items-center gap-4 min-w-0 flex-1">
                                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 shrink-0">
                                                {item.meal?.image ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={item.meal.image}
                                                        alt={item.mealName}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Package className="w-6 h-6 text-gray-400" />
                                                    </div>
                                                )}
                                            </div>

                                            <div className="min-w-0">
                                                {/* Quantity Badge & Meal Name */}
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-md shrink-0">
                                                        {item.quantity}x
                                                    </span>
                                                    <p className="font-extrabold text-gray-900 dark:text-white text-sm sm:text-base truncate">
                                                        {item.mealName}
                                                    </p>
                                                </div>

                                                {/* Price per unit */}
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                                                    ৳{itemPrice} each
                                                </p>
                                            </div>
                                        </div>

                                        {/* Right: Subtotal */}
                                        <div className="text-right shrink-0">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">
                                                Subtotal
                                            </p>
                                            <p className="font-black text-gray-900 dark:text-white text-base sm:text-lg">
                                                ৳{itemPrice * item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 flex items-center justify-between">
                            <span className="font-bold text-gray-600 dark:text-gray-300">Total Amount</span>
                            <span className="text-2xl font-black text-orange-500">৳{order.totalAmount}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 space-y-4">
                        <h2 className="font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
                            Customer Details
                        </h2>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold">
                                <User className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">{order.customer?.name}</p>
                                <p className="text-xs text-gray-500">{order.customer?.email}</p>
                            </div>
                        </div>
                        <div className="space-y-3 pt-2">
                            <div className="flex items-start gap-3 text-sm">
                                <Phone className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">{order.phone}</span>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">{order.deliveryAddress}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
                        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Update Status</h2>
                        <div className="space-y-2">
                            {order.status === "PLACED" && (
                                <Button onClick={() => handleUpdateStatus("PREPARING")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-orange-500 hover:bg-orange-600 font-bold">
                                    Start Preparing
                                </Button>
                            )}
                            {order.status === "PREPARING" && (
                                <Button onClick={() => handleUpdateStatus("READY")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-purple-500 hover:bg-purple-600 font-bold">
                                    Mark as Ready
                                </Button>
                            )}
                            {order.status === "READY" && (
                                <Button onClick={() => handleUpdateStatus("DELIVERED")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-green-500 hover:bg-green-600 font-bold">
                                    Mark as Delivered
                                </Button>
                            )}
                            {order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
                                <Button onClick={() => handleUpdateStatus("CANCELLED")} disabled={isUpdating} variant="outline" className="w-full rounded-xl h-11 border-red-200 text-red-500 hover:bg-red-50 font-bold">
                                    Cancel Order
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}