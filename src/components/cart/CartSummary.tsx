import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartSummaryProps {
    subtotal: number;
    deliveryFee: number;
    total: number;
    itemCount: number;
}

export function CartSummary({ subtotal, deliveryFee, total, itemCount }: CartSummaryProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
            <h2 className="text-xl font-black text-gray-950 dark:text-white mb-6">Order Summary</h2>

            <div className="space-y-4 text-sm font-medium text-gray-600 dark:text-gray-400 mb-6 border-b border-gray-100 dark:border-gray-800 pb-6">
                <div className="flex justify-between">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="text-gray-900 dark:text-white font-bold">৳{subtotal}</span>
                </div>
                <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="text-gray-900 dark:text-white font-bold">৳{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-green-500">
                    <span>Discount</span>
                    <span>- ৳0</span>
                </div>
            </div>

            <div className="flex justify-between items-center mb-8">
                <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                <span className="text-3xl font-black text-orange-500">৳{total}</span>
            </div>

            <Link href="/customer/checkout">
                <Button className="w-full h-14 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold shadow-xl shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1">
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
            </Link>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-gray-400">
                <ShieldCheck className="w-4 h-4" />
                100% Secure Checkout
            </div>
        </div>
    );
}