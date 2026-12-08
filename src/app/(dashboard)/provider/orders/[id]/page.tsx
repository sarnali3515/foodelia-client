"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, MapPin, Phone, User, Package, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dummy Data 
const orderDetails = {
    id: "ORD-101",
    status: "PLACED",
    createdAt: "2026-12-07T10:30:00Z",
    totalAmount: 750,
    deliveryAddress: "House 12, Road 5, Dhanmondi, Dhaka 1205",
    phone: "01712345678",
    customer: {
        name: "Niha",
        email: "niha@gmail.com",
    },
    orderItems: [
        { id: "1", mealName: "Special Chicken Kacchi", quantity: 2, price: 350 },
        { id: "2", mealName: "Borhani", quantity: 1, price: 50 },
    ],
};

export default function ProviderOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const [status, setStatus] = useState(orderDetails.status);
    const [isUpdating, setIsUpdating] = useState(false);


    const handleUpdateStatus = (newStatus: string) => {
        setIsUpdating(true);

        setTimeout(() => {
            setStatus(newStatus);
            setIsUpdating(false);
            // toast.success("Order status updated!");
        }, 1000);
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

    return (
        <div className="w-full min-w-0 space-y-6 max-w-5xl mx-auto">

            {/* Back Button */}
            <Link href="/provider/orders" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Orders
            </Link>

            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white">
                            Order #{orderDetails.id}
                        </h1>
                        <span className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold ${getStatusColor(status)}`}>
                            {status}
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {new Date(orderDetails.createdAt).toLocaleString()}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Order Items & Total */}
                <div className="lg:col-span-2 space-y-6">

                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5">
                            <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <Package className="w-5 h-5 text-orange-500" />
                                Order Items
                            </h2>
                        </div>
                        <div className="p-5 space-y-4">
                            {orderDetails.orderItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center font-bold text-orange-500">
                                            {item.quantity}x
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 dark:text-white">{item.mealName}</p>
                                            <p className="text-xs text-gray-500">৳{item.price} each</p>
                                        </div>
                                    </div>
                                    <p className="font-black text-gray-900 dark:text-white">৳{item.price * item.quantity}</p>
                                </div>
                            ))}
                        </div>
                        <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 flex items-center justify-between">
                            <span className="font-bold text-gray-600 dark:text-gray-300">Total Amount</span>
                            <span className="text-2xl font-black text-orange-500">৳{orderDetails.totalAmount}</span>
                        </div>
                    </div>

                </div>

                {/* Right Column: Customer Info & Actions */}
                <div className="space-y-6">

                    {/* Customer Details */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 space-y-4">
                        <h2 className="font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
                            Customer Details
                        </h2>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold">
                                <User className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 dark:text-white">{orderDetails.customer.name}</p>
                                <p className="text-xs text-gray-500">{orderDetails.customer.email}</p>
                            </div>
                        </div>
                        <div className="space-y-3 pt-2">
                            <div className="flex items-start gap-3 text-sm">
                                <Phone className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">{orderDetails.phone}</span>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                                <span className="text-gray-700 dark:text-gray-300 font-medium">{orderDetails.deliveryAddress}</span>
                            </div>
                        </div>
                    </div>

                    {/* Update Status Actions */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5">
                        <h2 className="font-bold text-gray-900 dark:text-white mb-4">Update Status</h2>
                        <div className="space-y-2">
                            {status === "PLACED" && (
                                <Button onClick={() => handleUpdateStatus("PREPARING")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-orange-500 hover:bg-orange-600 font-bold">
                                    Start Preparing
                                </Button>
                            )}
                            {status === "PREPARING" && (
                                <Button onClick={() => handleUpdateStatus("READY")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-purple-500 hover:bg-purple-600 font-bold">
                                    Mark as Ready
                                </Button>
                            )}
                            {status === "READY" && (
                                <Button onClick={() => handleUpdateStatus("DELIVERED")} disabled={isUpdating} className="w-full rounded-xl h-11 bg-green-500 hover:bg-green-600 font-bold">
                                    Mark as Delivered
                                </Button>
                            )}

                            {status !== "DELIVERED" && status !== "CANCELLED" && (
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