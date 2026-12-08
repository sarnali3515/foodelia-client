
import Link from "next/link";
import Image from "next/image";
import {
    ArrowLeft,
    ArrowRight,
    Home,
    Search,
    UtensilsCrossed,
} from "lucide-react";

export default function NotFound() {
    return (
        <main className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[#FDFBF7] dark:bg-gray-950 transition-colors duration-300 px-4 py-24">

            {/* Background Decorations */}
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-orange-200/30 dark:bg-orange-500/5 blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-orange-100/50 dark:bg-orange-500/5 blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full max-w-3xl mx-auto text-center">

                {/* Illustration */}
                <div className="relative w-full max-w-md mx-auto mb-8">

                    <div className="absolute inset-0 bg-orange-200/30 dark:bg-orange-500/10 blur-3xl rounded-full scale-75" />

                    <div className="relative aspect-4/3 flex items-center justify-center">
                        <Image
                            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=85&w=900&auto=format&fit=crop"
                            alt="Delicious pizza"
                            fill
                            sizes="(max-width: 768px) 90vw, 450px"
                            className="object-cover rounded-[2rem] opacity-90 shadow-2xl shadow-orange-900/10"
                        />

                        <div className="absolute inset-0 rounded-[2rem] bg-linear-to-t from-gray-950/70 via-gray-950/10 to-transparent" />

                        <div className="absolute bottom-5 left-0 right-0">
                            <p className="text-white text-7xl sm:text-8xl font-black tracking-tighter drop-shadow-lg">
                                404
                            </p>
                        </div>
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute -top-4 -right-2 sm:right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-orange-100 dark:border-gray-700 rotate-6">
                        <UtensilsCrossed className="text-orange-500" size={20} />
                        <span className="text-sm font-bold text-gray-800 dark:text-white">
                            Lost Your Meal?
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
                        <Search size={14} />
                        Page Not Found
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                        Oops! This page is{" "}
                        <span className="text-orange-500">off the menu.</span>
                    </h1>

                    <p className="max-w-lg mx-auto text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-7">
                        Looks like this page went missing from our kitchen.
                        Don't worry, there are plenty of delicious meals
                        waiting for you!
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">

                        <Link
                            href="/"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <Home size={18} />
                            Back to Home
                        </Link>

                        <Link
                            href="/meals"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-semibold text-sm hover:border-orange-300 dark:hover:border-orange-500/50 hover:text-orange-500 transition-all duration-200"
                        >
                            Explore Meals
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-orange-500 transition-colors pt-5"
                    >
                        <ArrowLeft size={15} />
                        Need help? Contact us
                    </Link>
                </div>
            </div>
        </main>
    );
}
