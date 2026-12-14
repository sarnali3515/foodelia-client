"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCategories } from "@/hooks/categories";
import { Skeleton } from "@/components/ui/skeleton";

export function Categories() {
    const { categories, isLoading } = useCategories();

    if (isLoading) {
        return (
            <section className="relative py-14 sm:py-20 lg:py-24 bg-[#FFFCF8] dark:bg-gray-950">
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">
                    <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-9 sm:mb-12 gap-5">
                        <div className="space-y-3">
                            <Skeleton className="h-8 w-40 bg-gray-200 dark:bg-gray-800" />
                            <Skeleton className="h-12 w-80 bg-gray-200 dark:bg-gray-800" />
                            <Skeleton className="h-5 w-64 bg-gray-200 dark:bg-gray-800" />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-x-2.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8 lg:gap-y-12">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <Skeleton className="w-20 h-20 sm:w-32 sm:h-32 rounded-full mb-4 bg-gray-200 dark:bg-gray-800" />
                                <Skeleton className="h-4 w-16 mb-2 bg-gray-200 dark:bg-gray-800" />
                                <Skeleton className="h-3 w-20 bg-gray-200 dark:bg-gray-800" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    const displayCategories = [...categories]
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        .slice(0, 6);

    return (
        <section className="relative py-14 sm:py-20 lg:py-24 bg-[#FFFCF8] dark:bg-gray-950 transition-colors duration-300 overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-orange-100/40 dark:bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-yellow-100/30 dark:bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-9 sm:mb-12 lg:mb-16 gap-5">
                    <div className="text-center sm:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                                Explore Categories
                            </span>
                        </div>

                        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                            What are you{" "}
                            <span className="text-orange-500">craving</span>
                            <br className="hidden sm:block" /> today?
                        </h2>

                        <p className="text-xs sm:text-base text-gray-500 dark:text-gray-400 mt-3 sm:mt-4 max-w-md leading-relaxed">
                            From comforting classics to something new, find the flavors that make your day delicious.
                        </p>
                    </div>

                    <Link
                        href="/meals"
                        className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-full border border-orange-200 dark:border-orange-500/20 text-sm font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
                    >
                        Explore All
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </Link>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-x-2.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8 lg:gap-y-12">
                    {displayCategories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/meals?categoryId=${category.id}`}
                            className="group flex flex-col items-center text-center min-w-0"
                        >
                            <div className="relative mb-3 sm:mb-5 2xl:mb-7">
                                <div className="absolute -inset-1.5 sm:-inset-2 2xl:-inset-3 rounded-full border border-dashed border-orange-200 dark:border-orange-500/20 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-700" />

                                <div className="relative w-19 h-19 min-[380px]:w-22 min-[380px]:h-22 sm:w-32 sm:h-32 md:w-36 md:h-36 2xl:w-48 2xl:h-48 rounded-full p-1 sm:p-1.5 2xl:p-2 bg-white dark:bg-gray-900 shadow-[0_8px_30px_rgba(0,0,0,0.07)] group-hover:shadow-[0_15px_35px_rgba(249,115,22,0.18)] transition-all duration-500 group-hover:-translate-y-1 sm:group-hover:-translate-y-2">
                                    <div className="relative w-full h-full rounded-full overflow-hidden">
                                        {category.image ? (
                                            <Image
                                                src={category.image}
                                                alt={category.name}
                                                fill
                                                sizes="(max-width: 640px) 80px, (max-width: 1024px) 144px, 192px"
                                                quality={90}
                                                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-orange-50 dark:bg-orange-500/10 text-orange-400 font-bold text-lg sm:text-2xl">
                                                {category.name.charAt(0)}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="absolute bottom-0 right-0 sm:bottom-1 sm:right-1 2xl:bottom-2 2xl:right-2 w-5 h-5 sm:w-7 sm:h-7 2xl:w-9 2xl:h-9 rounded-full bg-orange-500 border-2 sm:border-[3px] border-[#FFFCF8] dark:border-gray-950 flex items-center justify-center text-white text-[10px] sm:text-xs 2xl:text-sm opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                                    →
                                </div>
                            </div>

                            <h3 className="text-xs min-[380px]:text-sm sm:text-lg 2xl:text-xl font-extrabold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors duration-300 whitespace-nowrap">
                                {category.name}
                            </h3>

                            <p className="mt-1 text-[9px] min-[380px]:text-[10px] sm:text-xs 2xl:text-sm font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                Explore meals
                            </p>
                        </Link>
                    ))}
                </div>

                <div className="flex justify-center mt-8 sm:hidden">
                    <Link
                        href="/meals"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-orange-200 dark:border-orange-500/20 text-sm font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
                    >
                        Explore All
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </Link>
                </div>
            </div>
        </section>
    );
}