
import Link from "next/link";
import {
    Clock,
    CheckCircle2,
    ChevronRight,
    Package,
    Truck,
    XCircle,
    Store,
    CalendarDays,
    ShoppingBag,
    ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface OrderItem {
    id: string;
    mealName: string;
    quantity: number;
}

interface OrderCardProps {
    order: {
        id: string;
        totalAmount: number;
        status: "PLACED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
        createdAt: string;
        provider: { restaurantName: string };
        orderItems: OrderItem[];
    };
}

export function OrderCard({ order }: OrderCardProps) {
    const getStatusConfig = (status: string) => {
        switch (status) {
            case "PLACED":
                return {
                    color: "text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-500/10 dark:border-blue-500/20",
                    dot: "bg-blue-500",
                    icon: Clock,
                    label: "Order Placed",
                };
            case "PREPARING":
                return {
                    color: "text-orange-700 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-500/10 dark:border-orange-500/20",
                    dot: "bg-orange-500",
                    icon: Package,
                    label: "Preparing",
                };
            case "READY":
                return {
                    color: "text-purple-700 bg-purple-50 border-purple-200 dark:text-purple-400 dark:bg-purple-500/10 dark:border-purple-500/20",
                    dot: "bg-purple-500",
                    icon: CheckCircle2,
                    label: "Ready for Delivery",
                };
            case "DELIVERED":
                return {
                    color: "text-green-700 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-500/10 dark:border-green-500/20",
                    dot: "bg-green-500",
                    icon: Truck,
                    label: "Delivered",
                };
            case "CANCELLED":
                return {
                    color: "text-red-700 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-500/10 dark:border-red-500/20",
                    dot: "bg-red-500",
                    icon: XCircle,
                    label: "Cancelled",
                };
            default:
                return {
                    color: "text-gray-600 bg-gray-50 border-gray-200 dark:text-gray-400 dark:bg-gray-500/10 dark:border-gray-500/20",
                    dot: "bg-gray-400",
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

    return (
        <div className="group bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:shadow-gray-200/40 dark:hover:shadow-black/10 hover:border-orange-200 dark:hover:border-orange-500/30 transition-all duration-300">

            {/* Top Section */}
            <div className="px-5 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/70 dark:bg-white/[0.02]">
                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
                            <ShoppingBag className="w-5 h-5 text-orange-500" />
                        </div>

                        <div>
                            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                                Order ID
                            </p>
                            <p className="text-sm font-bold text-gray-900 dark:text-white mt-0.5">
                                #{order.id.slice(-6).toUpperCase()}
                            </p>
                        </div>
                    </div>

                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold ${statusConfig.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig.label}
                    </div>
                </div>
            </div>

            {/* Order Content */}
            <div className="p-5 sm:p-6">

                {/* Restaurant Info */}
                <div className="flex items-start gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                        <Store className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white truncate">
                            {order.provider.restaurantName}
                        </h3>

                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                            <CalendarDays className="w-3.5 h-3.5" />
                            <span>{orderDate}</span>
                            <span className="text-gray-300 dark:text-gray-700">•</span>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{orderTime}</span>
                        </div>
                    </div>
                </div>

                {/* Items */}
                <div className="rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 p-4">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            Order Summary
                        </p>
                        <span className="text-[11px] text-gray-400 font-medium">
                            {order.orderItems.length} {order.orderItems.length === 1 ? "item" : "items"}
                        </span>
                    </div>

                    <div className="space-y-2.5">
                        {order.orderItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-3 text-sm"
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <span className="w-6 h-6 rounded-md bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 flex items-center justify-center text-[11px] font-bold text-gray-500 shrink-0">
                                        {item.quantity}
                                    </span>

                                    <span className="text-gray-700 dark:text-gray-300 truncate">
                                        {item.mealName}
                                    </span>
                                </div>

                                <span className="text-xs font-medium text-gray-400 shrink-0">
                                    × {item.quantity}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
                    <div>
                        <p className="text-xs font-medium text-gray-400 mb-1">
                            Total Amount
                        </p>
                        <p className="text-xl font-extrabold text-gray-900 dark:text-white">
                            ৳{order.totalAmount.toLocaleString("en-BD")}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        {order.status === "PLACED" && (
                            <Button
                                variant="outline"
                                className="h-10 px-4 rounded-lg text-xs font-bold border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-red-500/30 dark:hover:bg-red-500/10"
                            >
                                <XCircle className="w-3.5 h-3.5 mr-1.5" />
                                Cancel
                            </Button>
                        )}

                        <Link href={`/customer/orders/${order.id}`}>
                            <Button className="h-10 px-4 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-sm shadow-orange-500/20">
                                View Details
                                <ArrowUpRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
