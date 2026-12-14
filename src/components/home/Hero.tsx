
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    ShieldCheck,
    Truck,
    Store,
    ShoppingBag,
} from "lucide-react";

export function Hero() {
    return (
        <section className="relative bg-[#FDFBF7] dark:bg-gray-950 overflow-hidden transition-colors duration-300">

            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-72 h-72 sm:w-96 sm:h-96 bg-orange-100 dark:bg-orange-500/10 rounded-full blur-3xl opacity-60" />
                <div className="absolute top-40 -right-20 w-64 h-64 sm:w-80 sm:h-80 bg-yellow-100 dark:bg-orange-400/10 rounded-full blur-3xl opacity-60" />
                <div className="absolute bottom-0 left-1/3 w-56 h-56 sm:w-72 sm:h-72 bg-orange-50 dark:bg-orange-500/5 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 pt-24 pb-12 sm:pt-28 sm:pb-14 md:pt-32 md:pb-16 lg:pt-28 lg:pb-12 xl:pt-32 xl:pb-16 2xl:pt-36 2xl:pb-20 flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 lg:gap-6 xl:gap-10 2xl:gap-14 relative z-10">

                {/* Left Content */}
                <div className="w-full lg:w-[48%] xl:w-[47%] 2xl:w-[46%] max-w-xl 2xl:max-w-2xl z-10 text-center lg:text-left">

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 mb-5 sm:mb-6">
                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-orange-600 dark:text-orange-400">
                            Your Cravings, Covered
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-[36px] leading-[1.12] sm:text-[46px] sm:leading-[1.1] md:text-[54px] lg:text-[56px] xl:text-[64px] 2xl:text-[72px] font-extrabold text-gray-950 dark:text-white tracking-tight mb-5 sm:mb-6">
                        Good food.
                        <br />
                        Great mood.
                    </h1>

                    {/* Description */}
                    <p className="text-sm sm:text-base md:text-[17px] xl:text-lg text-gray-600 dark:text-gray-400 mb-7 sm:mb-8 max-w-md md:max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        From everyday favorites to exciting new flavors, discover
                        delicious meals from restaurants around you and get
                        your cravings delivered right to your door.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-row items-center gap-3 sm:gap-4 justify-center lg:justify-start w-full max-w-md mx-auto lg:mx-0">

                        {/* Primary Button */}
                        <Link href="/meals" className="flex-1 min-w-0">
                            <Button
                                size="lg"
                                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-2 sm:px-8 h-12 sm:h-13 text-xs sm:text-sm md:text-base font-bold shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 w-full cursor-pointer whitespace-nowrap"
                            >
                                Explore Meals
                                <ArrowRight className="ml-1.5 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                            </Button>
                        </Link>

                        {/* Secondary Button - Explore Restaurants */}
                        <Link
                            href="/restaurants"
                            className="flex-1 min-w-0 flex items-center justify-center gap-1.5 sm:gap-3 px-2 sm:px-6 h-12 sm:h-13 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-300"
                        >
                            <Store className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-gray-600 dark:text-gray-400 group-hover:text-orange-500 transition-colors" />
                            <span className="text-xs sm:text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors whitespace-nowrap">
                                Find Restaurants
                            </span>
                        </Link>
                    </div>

                    {/* Trust Badges - Hidden on Mobile */}
                    <div className="hidden sm:grid mt-10 sm:mt-12 lg:mt-12 xl:mt-14 pt-6 sm:pt-7 border-t border-gray-200/80 dark:border-white/10 grid-cols-3 gap-3 xl:gap-5">

                        {/* Wide Choice */}
                        <div className="flex items-center justify-center lg:justify-start gap-3">
                            <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center">
                                <Store className="text-orange-500 w-4.5 h-4.5 sm:w-5 sm:h-5" />
                            </div>

                            <div className="text-left">
                                <h4 className="text-xs sm:text-[13px] font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                    More to Explore
                                </h4>
                                <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 whitespace-nowrap">
                                    Local Food Favorites
                                </p>
                            </div>
                        </div>

                        {/* Fast Delivery */}
                        <div className="flex items-center justify-center lg:justify-start gap-3">
                            <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center">
                                <Truck className="text-orange-500 w-4.5 h-4.5 sm:w-5 sm:h-5" />
                            </div>

                            <div className="text-left">
                                <h4 className="text-xs sm:text-[13px] font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                    Fast Delivery
                                </h4>
                                <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 whitespace-nowrap">
                                    Fresh to Your Door
                                </p>
                            </div>
                        </div>

                        {/* Secure Payment */}
                        <div className="flex items-center justify-center lg:justify-start gap-3">
                            <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 flex items-center justify-center">
                                <ShieldCheck className="text-orange-500 w-4.5 h-4.5 sm:w-5 sm:h-5" />
                            </div>

                            <div className="text-left">
                                <h4 className="text-xs sm:text-[13px] font-bold text-gray-900 dark:text-white whitespace-nowrap">
                                    Secure Checkout
                                </h4>
                                <p className="text-[10px] sm:text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 whitespace-nowrap">
                                    Safe & Easy Payments
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Content (Three Plate Image Area) */}
                <div className="w-full lg:w-[52%] xl:w-[53%] 2xl:w-[54%] relative flex justify-center lg:justify-end items-center z-10 mt-2 sm:mt-4 lg:mt-0">

                    <div className="relative w-[min(88vw,360px)] sm:w-[min(80vw,430px)] md:w-[min(75vw,500px)] lg:w-[min(48vw,500px)] xl:w-[min(46vw,570px)] 2xl:w-[min(44vw,640px)] aspect-square flex items-center justify-center">

                        {/* Main Decorative Circle */}
                        <div className="absolute inset-[5%] bg-linear-to-tr from-orange-100 to-orange-50 dark:from-orange-500/20 dark:to-orange-400/5 rounded-full shadow-inner" />

                        <div className="absolute inset-[11%] rounded-full border border-orange-100/70 dark:border-orange-500/20" />

                        {/* Main Plate */}
                        <Image
                            src="/images/hero.png"
                            alt="Delicious Food Plate"
                            width={700}
                            height={700}
                            className="absolute z-20 w-[78%] h-[78%] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.18)] hover:scale-105 transition-transform duration-700 ease-out"
                            priority
                        />

                        {/* Top Left Plate */}
                        <Image
                            src="/images/hero-2.png"
                            alt="Delicious Food"
                            width={400}
                            height={400}
                            className="absolute z-30 top-[3%] left-[-1%] sm:left-[1%] w-[42%] h-[42%] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.18)] plate-left"
                        />

                        {/* Bottom Right Plate */}
                        <Image
                            src="/images/hero-3.png"
                            alt="Delicious Food"
                            width={400}
                            height={400}
                            className="absolute z-30 bottom-[2%] right-[-1%] sm:right-[1%] w-[43%] h-[43%] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.18)] plate-right"
                        />

                        {/* Floating Easy Ordering Badge */}
                        <div className="absolute top-[12%] right-[-2%] sm:right-0 bg-white dark:bg-gray-900 px-2.5 sm:px-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-xl border border-gray-100/80 dark:border-white/10 flex items-center gap-2 sm:gap-3 z-40">
                            <div className="bg-orange-100 dark:bg-orange-500/15 p-2 sm:p-2.5 rounded-xl text-orange-500">
                                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>

                            <div>
                                <p className="text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">
                                    Convenient
                                </p>
                                <p className="text-[11px] sm:text-sm font-black text-gray-900 dark:text-white whitespace-nowrap">
                                    Easy Ordering
                                </p>
                            </div>
                        </div>

                        {/* Floating Orders Badge */}
                        <div className="absolute bottom-[12%] left-[-2%] sm:left-0 bg-white dark:bg-gray-900 px-2.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl shadow-xl border border-gray-100/80 dark:border-white/10 flex items-center gap-2 sm:gap-3 z-40">

                            <div className="flex -space-x-3">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-orange-200 border-2 border-white dark:border-gray-900" />
                                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-yellow-200 border-2 border-white dark:border-gray-900" />
                                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-green-200 border-2 border-white dark:border-gray-900" />
                            </div>

                            <div>
                                <p className="text-[11px] sm:text-sm font-black text-gray-900 dark:text-white whitespace-nowrap">
                                    Happy Customers
                                </p>
                                <p className="text-[9px] sm:text-xs text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">
                                    Loved by Food Lovers
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
