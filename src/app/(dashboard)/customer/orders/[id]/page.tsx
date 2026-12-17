"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, Phone, CreditCard, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useOrderById } from "@/hooks/orders";
import { Skeleton } from "@/components/ui/skeleton";
import { use } from "react";
import { OrderItemReview } from "@/components/reviews/OrderItemReview";

const statusSteps = ["PLACED", "PREPARING", "READY", "DELIVERED"];

export default function CustomerOrderDetailsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const resolvedParams = use(params);
    const { order, isLoading, isError, mutate } = useOrderById(
        resolvedParams.id
    );

    if (isLoading) {
        return (
            <div className="w-full max-w-4xl mx-auto space-y-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-24 rounded-2xl" />
                <Skeleton className="h-40 rounded-2xl" />
            </div>
        );
    }

    if (isError || !order) {
        return (
            <div className="w-full max-w-4xl mx-auto text-center py-32">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Order not found
                </h2>
                <Link href="/customer/orders">
                    <Button className="mt-4 rounded-full">Back to My Orders</Button>
                </Link>
            </div>
        );
    }

    const currentStepIndex = statusSteps.indexOf(order.status);

    const restaurantName =
        order.orderItems[0]?.meal?.provider?.restaurantName || "Restaurant";

    const orderReviews = (order as any).reviews as
        | Array<{
            id: string;
            mealId: string;
            rating: number;
            comment: string;
            createdAt: string;
        }>
        | undefined;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            <Link
                href="/customer/orders"
                className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-orange-500 transition-colors"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to My Orders
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">
                        Order ID
                    </p>
                    <h1 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white">
                        #{order.id.slice(-6).toUpperCase()}
                    </h1>
                </div>
                <div className="text-left sm:text-right">
                    <p className="text-xs text-gray-500 font-medium mb-1">
                        Order Date
                    </p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                        {new Date(order.createdAt).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <h2 className="text-lg font-black text-gray-950 dark:text-white mb-8">
                    Order Status
                </h2>
                <div className="relative flex justify-between">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 dark:bg-gray-800 -translate-y-1/2 z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-orange-500 -translate-y-1/2 z-0 transition-all duration-500"
                        style={{
                            width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%`,
                        }}
                    />
                    {statusSteps.map((step, index) => {
                        const isActive = index <= currentStepIndex;
                        const isCurrent = index === currentStepIndex;
                        return (
                            <div
                                key={step}
                                className="relative z-10 flex flex-col items-center gap-2"
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${isActive
                                            ? "bg-orange-500 border-orange-500 text-white"
                                            : "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 text-gray-400"
                                        }`}
                                >
                                    {index + 1}
                                </div>
                                <span
                                    className={`text-[10px] sm:text-xs font-bold ${isCurrent
                                            ? "text-orange-500"
                                            : "text-gray-500"
                                        }`}
                                >
                                    {step}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 flex items-center gap-2">
                        <Receipt className="w-5 h-5 text-orange-500" />
                        <h2 className="font-bold text-gray-900 dark:text-white">
                            Order Summary
                        </h2>
                    </div>
                    <div className="p-5 space-y-4">
                        <p className="text-xs font-bold text-orange-500 uppercase">
                            {restaurantName}
                        </p>
                        {order.orderItems.map((item) => {
                            const itemPrice = item.meal?.price ?? item.price ?? 0;
                            const existingReview = orderReviews?.find(
                                (r) => r.mealId === item.mealId
                            );

                            return (
                                <div key={item.id}>
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                                                {item.meal?.image ? (
                                                    <Image
                                                        src={item.meal.image}
                                                        alt={item.mealName}
                                                        fill
                                                        sizes="48px"
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Receipt className="w-5 h-5 text-gray-400" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 text-[10px] font-black px-1.5 py-0.5 rounded-md shrink-0">
                                                        {item.quantity}x
                                                    </span>
                                                    <p className="font-medium text-gray-900 dark:text-white text-sm truncate">
                                                        {item.mealName}
                                                    </p>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-0.5">
                                                    ৳{itemPrice} each
                                                </p>
                                            </div>
                                        </div>
                                        <p className="font-bold text-gray-900 dark:text-white text-sm whitespace-nowrap">
                                            ৳{itemPrice * item.quantity}
                                        </p>
                                    </div>

                                    {order.status === "DELIVERED" && (
                                        <OrderItemReview
                                            mealId={item.mealId}
                                            mealName={item.mealName}
                                            orderId={order.id}
                                            existingReview={existingReview as any}
                                            onMutate={() => mutate()}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5 flex items-center justify-between">
                        <span className="font-bold text-gray-600 dark:text-gray-300">
                            Total
                        </span>
                        <span className="text-xl font-black text-orange-500">
                            ৳{order.totalAmount}
                        </span>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 space-y-6">
                    <div>
                        <h2 className="font-bold text-gray-900 dark:text-white mb-4">
                            Delivery Details
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-1">
                                        Address
                                    </p>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white leading-relaxed">
                                        {order.deliveryAddress}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-gray-400 shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-1">
                                        Phone
                                    </p>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        {order.phone}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <CreditCard className="w-5 h-5 text-gray-400 shrink-0" />
                                <div>
                                    <p className="text-xs text-gray-500 font-medium mb-1">
                                        Payment Method
                                    </p>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        {order.paymentMethod?.replace(/_/g, " ")}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                        <Button className="w-full rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-bold h-11">
                            Need Help?
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}