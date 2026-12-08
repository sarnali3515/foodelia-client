"use client";

import { Button } from "@/components/ui/button";

// Dummy Data
const orders = [
    { id: "ORD-101", customer: "Niha", total: 750, status: "PLACED", date: "2026-12-07" },
    { id: "ORD-102", customer: "Rahat", total: 450, status: "PREPARING", date: "2026-12-07" },
];

export default function ProviderOrdersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-black text-gray-950 dark:text-white">Incoming Orders</h1>
                <p className="text-gray-500 mt-1">Manage and update your order statuses.</p>
            </div>

            <div className="grid gap-4">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                        <div>
                            <p className="text-sm font-bold text-orange-500">{order.id}</p>
                            <h3 className="text-lg font-black text-gray-900 dark:text-white">Customer: {order.customer}</h3>
                            <p className="text-gray-500 text-sm">Total: ৳{order.total} • {order.date}</p>
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <span className="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-100 text-orange-700 shrink-0">
                                {order.status}
                            </span>
                            <Button className="w-full sm:w-auto rounded-full font-bold">Update Status</Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}