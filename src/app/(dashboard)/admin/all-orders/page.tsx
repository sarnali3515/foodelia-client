"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    Eye,
    MoreVertical,
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Dummy Data (পরে SWR: GET /api/admin/orders থেকে আসবে)
const dummyOrders = [
    {
        id: "ORD-123456",
        customer: { name: "Niha", email: "niha@gmail.com" },
        provider: { restaurantName: "Kacchi Bhai" },
        totalAmount: 750,
        status: "DELIVERED",
        paymentStatus: "PAID",
        createdAt: "2026-12-08T10:30:00Z",
    },
    {
        id: "ORD-789012",
        customer: { name: "Rahat", email: "rahat@gmail.com" },
        provider: { restaurantName: "Burger King" },
        totalAmount: 450,
        status: "PREPARING",
        paymentStatus: "PENDING",
        createdAt: "2026-12-08T11:15:00Z",
    },
    {
        id: "ORD-345678",
        customer: { name: "Nusrat", email: "nusrat@gmail.com" },
        provider: { restaurantName: "Sultan's Dine" },
        totalAmount: 1200,
        status: "CANCELLED",
        paymentStatus: "PENDING",
        createdAt: "2026-12-07T18:45:00Z",
    },
    {
        id: "ORD-901234",
        customer: { name: "Tanvir", email: "tanvir@gmail.com" },
        provider: { restaurantName: "Pizza Hut" },
        totalAmount: 800,
        status: "PLACED",
        paymentStatus: "PENDING",
        createdAt: "2026-12-08T12:00:00Z",
    },
];

export default function AdminOrdersPage() {
    const [searchQuery, setSearchQuery] = useState("");

    // সার্চ ফিল্টার
    const filteredOrders = dummyOrders.filter(
        (order) =>
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.provider.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // স্ট্যাটাস ব্যাজ কনফিগারেশন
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

    // পেমেন্ট স্ট্যাটাস কনফিগারেশন
    const getPaymentStyle = (status: string) => {
        return status === "PAID"
            ? "text-green-600 dark:text-green-400 font-bold"
            : "text-yellow-600 dark:text-yellow-400 font-bold";
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-gray-950 dark:text-white">All Orders</h1>
                    <p className="text-gray-500 mt-1">Monitor and manage all platform orders.</p>
                </div>

                {/* Export Button (Optional) */}
                <Button variant="outline" className="rounded-full font-bold border-gray-200 dark:border-gray-800">
                    Export CSV
                </Button>
            </div>

            {/* Search & Filter Bar */}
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

            {/* Orders Table */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-200">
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
                                            <p className="font-bold text-gray-900 dark:text-white text-sm">{order.customer.name}</p>
                                            <p className="text-xs text-gray-500">{order.customer.email}</p>
                                        </td>
                                        <td className="p-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            {order.provider.restaurantName}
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
                                                {order.paymentStatus}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString("en-GB")}
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-blue-500 hover:text-blue-600 hover:bg-blue-50">
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                                                    <MoreVertical className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Static Demo) */}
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

        </div>
    );
}