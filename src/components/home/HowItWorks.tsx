import { Search, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";

// Dummy Data for Steps
const steps = [
    {
        id: 1,
        title: "Choose Your Meal",
        description: "Browse through our wide selection of restaurants and pick your favorite dishes.",
        icon: Search,
        color: "bg-blue-500",
        bgLight: "bg-blue-50 dark:bg-blue-500/10",
        textColor: "text-blue-500",
    },
    {
        id: 2,
        title: "Place Your Order",
        description: "Add items to your cart and checkout easily with our secure payment methods.",
        icon: ShoppingBag,
        color: "bg-orange-500",
        bgLight: "bg-orange-50 dark:bg-orange-500/10",
        textColor: "text-orange-500",
    },
    {
        id: 3,
        title: "Fast Delivery",
        description: "Sit back and relax. Your hot and fresh food will be delivered right to your door.",
        icon: Truck,
        color: "bg-green-500",
        bgLight: "bg-green-50 dark:bg-green-500/10",
        textColor: "text-green-500",
    },
];

export function HowItWorks() {
    return (
        <section className="py-20 sm:py-28 bg-[#FDFBF7] dark:bg-gray-950 transition-colors duration-300 relative overflow-hidden">

            {/* Background Decorative Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100/50 dark:bg-orange-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                            Simple & Easy
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                        How It Works
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-base sm:text-lg font-medium">
                        Get your favorite meals delivered in just three simple steps.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 relative">

                    {/* Connector Line (Desktop Only) */}
                    <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent -z-10" />

                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className="group relative flex flex-col items-center text-center"
                        >
                            {/* Icon Container with Number Badge */}
                            <div className="relative mb-8">
                                <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full ${step.bgLight} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-${step.textColor.split('-')[1]}-500/20`}>
                                    <step.icon className={`w-10 h-10 sm:w-12 sm:h-12 ${step.textColor} transition-transform duration-500 group-hover:scale-110`} strokeWidth={1.5} />
                                </div>

                                {/* Number Badge */}
                                <div className={`absolute top-0 right-0 w-8 h-8 sm:w-10 sm:h-10 ${step.color} text-white rounded-full flex items-center justify-center font-black text-sm sm:text-lg border-4 border-[#FDFBF7] dark:border-gray-950 shadow-md transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12`}>
                                    {step.id}
                                </div>
                            </div>

                            {/* Text Content */}
                            <h3 className="text-xl sm:text-2xl font-bold text-gray-950 dark:text-white mb-3 group-hover:text-orange-500 transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Call to Action Button */}
                <div className="mt-16 text-center">
                    <Link
                        href="/meals"
                        className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold px-8 py-4 rounded-full hover:bg-orange-500 dark:hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1">
                        Start Ordering Now
                    </Link>
                </div>

            </div>
        </section>
    );
}