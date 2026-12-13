"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    Eye,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Phone,
    User,
    Store,
    CreditCard,
    CalendarDays,
    Package,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { useAdminOrders } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";
import { Order } from "@/types/order";

export default function AdminOrdersPage() {
    const { orders, isLoading } = useAdminOrders();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const filteredOrders = orders.filter(
        (order) =>
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.provider?.restaurantName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "PLACED": return "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400";
            case "PREPARING": return "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400";
            case "READY": return "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400";
            case "DELIVERED": return "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400";
            case "CANCELLED": return "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    const getPaymentStyle = (status?: string) => {
        return status === "PAID"
            ? "text-green-600 dark:text-green-400 font-bold"
            : "text-yellow-600 dark:text-yellow-400 font-bold";
    };

    const handleOpenDetails = (order: Order) => {
        setSelectedOrder(order);
        setIsSheetOpen(true);
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-12 w-64" />
                <Skeleton className="h-16 rounded-2xl" />
                <Skeleton className="h-96 rounded-2xl" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-950 dark:text-white">All Orders</h1>
                    <p className="text-gray-500 mt-1">Monitor and manage all platform orders.</p>
                </div>

                <Button variant="outline" className="rounded-full font-bold border-gray-200 dark:border-gray-800">
                    Export CSV
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="relative w-full sm:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search by Order ID, Customer, or Restaurant..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-11 rounded-xl bg-gray-50 dark:bg-gray-950 border-gray-200 dark:border-gray-800 focus-visible:ring-orange-500"
                    />
                </div>

                <Button variant="outline" className="rounded-xl h-11 border-gray-200 dark:border-gray-800 w-full sm:w-auto flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filter by Status
                </Button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-225">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-gray-800 text-sm">
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Order ID</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Customer</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Restaurant</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Total</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Status</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Payment</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300">Date</th>
                                <th className="p-4 font-bold text-gray-600 dark:text-gray-300 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="p-8 text-center text-gray-500 font-medium">
                                        No orders found matching your search.
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map((order) => (
                                    <tr key={order.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                        <td className="p-4 font-bold text-gray-900 dark:text-white text-sm">
                                            #{order.id.slice(-6)}
                                        </td>
                                        <td className="p-4">
                                            <p className="font-bold text-gray-900 dark:text-white text-sm">{order.customer?.name || "Customer"}</p>
                                            <p className="text-xs text-gray-500">{order.customer?.email}</p>
                                        </td>
                                        <td className="p-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {order.provider?.restaurantName || order.orderItems?.[0]?.meal?.provider?.restaurantName || "N/A"}
                                        </td>
                                        <td className="p-4 font-black text-gray-900 dark:text-white text-sm">
                                            ৳{order.totalAmount}
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${getStatusStyle(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`text-xs ${getPaymentStyle(order.paymentStatus)}`}>
                                                {order.paymentStatus || "PENDING"}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString("en-GB")}
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    onClick={() => handleOpenDetails(order)}
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 rounded-full text-blue-500 hover:text-blue-600 hover:bg-blue-50"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-sm">
                    <p className="text-gray-500 font-medium">Showing 1 to {filteredOrders.length} of {filteredOrders.length} results</p>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" disabled>
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <Button className="h-8 w-8 rounded-lg bg-orange-500 text-white font-bold hover:bg-orange-600">1</Button>
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" disabled>
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>

            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetContent className="sm:max-w-md overflow-y-auto p-0 border-l border-gray-100 dark:border-gray-800">
                    <SheetHeader className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 sticky top-0 z-10">
                        <SheetTitle className="text-xl font-black">Order Details</SheetTitle>
                    </SheetHeader>

                    {selectedOrder && (
                        <div className="p-6 space-y-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-1">Order ID</p>
                                    <p className="text-lg font-black text-gray-900 dark:text-white">
                                        #{selectedOrder.id.slice(-6)}
                                    </p>
                                </div>
                                <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${getStatusStyle(selectedOrder.status)}`}>
                                    {selectedOrder.status}
                                </span>
                            </div>

                            <div className="bg-gray-50 dark:bg-white/5 rounded-2xl p-5 space-y-4">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                                    <Package className="w-4 h-4 text-orange-500" />
                                    Order Items
                                </h3>
                                <div className="space-y-3">
                                    {selectedOrder.orderItems.map((item) => {
                                        const itemPrice = item.meal?.price ?? item.price ?? 0;
                                        return (
                                            <div key={item.id} className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-3">
                                                    <span className="w-6 h-6 rounded-md bg-white dark:bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-500">
                                                        {item.quantity}x
                                                    </span>
                                                    <span className="font-medium text-gray-900 dark:text-white">{item.mealName}</span>
                                                </div>
                                                <span className="font-bold text-gray-900 dark:text-white">৳{itemPrice * item.quantity}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                                    <span className="font-bold text-gray-600 dark:text-gray-300">Total</span>
                                    <span className="text-lg font-black text-orange-500">৳{selectedOrder.totalAmount}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                                    <User className="w-4 h-4 text-orange-500" />
                                    Customer Information
                                </h3>
                                <div className="space-y-3 text-sm">
                                    <p className="font-bold text-gray-900 dark:text-white">{selectedOrder.customer?.name || "Customer"}</p>
                                    <p className="text-gray-500">{selectedOrder.customer?.email}</p>
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                        <Phone className="w-4 h-4" />
                                        {selectedOrder.customer?.phone || selectedOrder.phone}
                                    </div>
                                    <div className="flex items-start gap-2 text-gray-600 dark:text-gray-400">
                                        <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                                        {selectedOrder.deliveryAddress}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-800">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                                    <Store className="w-4 h-4 text-orange-500" />
                                    Provider Details
                                </h3>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    {selectedOrder.provider?.restaurantName || selectedOrder.orderItems?.[0]?.meal?.provider?.restaurantName || "N/A"}
                                </p>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-800">
                                <h3 className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                                    <CreditCard className="w-4 h-4 text-orange-500" />
                                    Payment & Date
                                </h3>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Method</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.paymentMethod?.replace(/_/g, " ")}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">Status</span>
                                    <span className={getPaymentStyle(selectedOrder.paymentStatus)}>{selectedOrder.paymentStatus || "PENDING"}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500 flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5" /> Date</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {new Date(selectedOrder.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}