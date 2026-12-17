import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartSummaryProps {
    subtotal: number;
    deliveryFee: number;
    total: number;
    itemCount: number;
    checkoutHref?: string;
}

export function CartSummary({
    subtotal,
    deliveryFee,
    total,
    itemCount,
    checkoutHref = "/checkout",
}: CartSummaryProps) {
    const isDisabled = itemCount === 0;

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl sm:rounded-[2rem] p-4 sm:p-8 border border-gray-100 dark:border-gray-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h2 className="text-lg sm:text-xl font-black text-gray-950 dark:text-white mb-5 sm:mb-6">
                Order Summary
            </h2>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-5 sm:mb-6 border-b border-gray-100 dark:border-gray-800 pb-5 sm:pb-6">
                <div className="flex justify-between items-center gap-3">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="text-gray-900 dark:text-white font-bold whitespace-nowrap">
                        ৳{subtotal}
                    </span>
                </div>
                <div className="flex justify-between items-center gap-3">
                    <span>Delivery Fee</span>
                    <span className="text-gray-900 dark:text-white font-bold whitespace-nowrap">
                        ৳{deliveryFee}
                    </span>
                </div>
                <div className="flex justify-between items-center gap-3 text-green-500">
                    <span>Discount</span>
                    <span className="whitespace-nowrap">- ৳0</span>
                </div>
            </div>

            <div className="flex justify-between items-center gap-3 mb-6 sm:mb-8">
                <span className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">
                    Total
                </span>
                <span className="text-2xl sm:text-3xl font-black text-orange-500 whitespace-nowrap">
                    ৳{total}
                </span>
            </div>

            {isDisabled ? (
                <Button
                    disabled
                    className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm sm:text-lg font-bold cursor-not-allowed"
                >
                    Select items to checkout
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </Button>
            ) : (
                <Link href={checkoutHref} className="block">
                    <Button className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-sm sm:text-lg font-bold shadow-xl shadow-orange-500/20 transition-all duration-300 sm:hover:-translate-y-1">
                        Proceed to Checkout
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                    </Button>
                </Link>
            )}

            <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2 text-[10px] sm:text-xs font-bold text-gray-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                100% Secure Checkout
            </div>
        </div>
    );
}