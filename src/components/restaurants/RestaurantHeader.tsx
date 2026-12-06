import { Star, MapPin, Clock, Phone, ShieldCheck } from "lucide-react";

interface RestaurantHeaderProps {
    provider: {
        id: string;
        restaurantName: string;
        description: string | null;
        address: string;
        logo: string | null;
        coverImage: string | null;
        openingTime: string | null;
        closingTime: string | null;
        user: { name: string; email: string };
        _count?: { meals: number };
    };
}

export function RestaurantHeader({ provider }: RestaurantHeaderProps) {
    const coverImage = provider.coverImage || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop";
    const logoImage = provider.logo || "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop";
    const rating = 4.8; // পরে ডাইনামিক করবেন

    return (
        <div className="relative w-full">

            {/* Cover Image */}
            <div className="relative w-full h-75 sm:h-100 lg:h-112.5 overflow-hidden">
                <img
                    src={coverImage}
                    alt={provider.restaurantName}
                    className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10" />
            </div>

            {/* Info Container */}
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative">

                {/* Main Info Card (Overlapping the cover image) */}
                <div className="relative -mt-20 sm:-mt-24 bg-white dark:bg-gray-900 rounded-[2rem] p-6 sm:p-8 shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row items-center md:items-start gap-6 z-10">

                    {/* Logo */}
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-900 shadow-lg overflow-hidden shrink-0 bg-white -mt-16 md:-mt-20 relative z-20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={logoImage}
                            alt={`${provider.restaurantName} logo`}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Text Info */}
                    <div className="flex-1 text-center md:text-left mt-2 md:mt-0">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-2">
                            <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-white tracking-tight">
                                {provider.restaurantName}
                            </h1>
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400 px-3 py-1.5 rounded-full text-sm font-bold border border-green-200 dark:border-green-500/20">
                                <ShieldCheck className="w-4 h-4" />
                                Verified
                            </div>
                        </div>

                        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base mb-4 max-w-2xl">
                            {provider.description || "Serving the best local dishes with love and fresh ingredients."}
                        </p>

                        {/* Meta Data */}
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-bold text-gray-900 dark:text-white">{rating}</span> (120+ reviews)
                            </div>
                            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                <MapPin className="w-4 h-4 text-orange-500" />
                                {provider.address}
                            </div>
                            <div className="flex items-center gap-1.5 bg-gray-50 dark:bg-white/5 px-3 py-1.5 rounded-lg">
                                <Clock className="w-4 h-4 text-orange-500" />
                                {provider.openingTime || "10:00 AM"} - {provider.closingTime || "10:00 PM"}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}