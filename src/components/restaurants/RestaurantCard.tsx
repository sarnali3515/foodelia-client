import Link from "next/link";
import { Star, MapPin, Clock } from "lucide-react";

interface RestaurantCardProps {
    provider: {
        id: string;
        restaurantName: string;
        address: string;
        logo: string | null;
        coverImage: string | null;
        openingTime: string | null;
        closingTime: string | null;
        _count?: { meals: number };
        rating?: number;
    };
}

export function RestaurantCard({ provider }: RestaurantCardProps) {
    const coverImage = provider.coverImage || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop";
    const logoImage = provider.logo || "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop";

    const rating = provider.rating || 4.5;

    return (
        <Link
            href={`/restaurants/${provider.id}`}
            className="group relative rounded-[2rem] overflow-hidden h-85 shadow-lg hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-end"
        >
            {/* Background Image */}
            <img
                src={coverImage}
                alt={provider.restaurantName}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent opacity-90" />

            {/* Top Badges */}
            <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-10">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {rating.toFixed(1)}
                </div>
                {provider.openingTime && (
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold shadow-lg">
                        <Clock className="w-3.5 h-3.5" />
                        {provider.openingTime} - {provider.closingTime}
                    </div>
                )}
            </div>

            {/* Content Bottom */}
            <div className="relative p-6 sm:p-8 z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full border-2 border-white shadow-xl overflow-hidden shrink-0 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={logoImage}
                            alt={`${provider.restaurantName} logo`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                            {provider.restaurantName}
                        </h3>
                        <div className="flex items-center gap-1 text-gray-300 text-xs sm:text-sm mt-1 font-medium">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span className="line-clamp-1">{provider.address}</span>
                        </div>
                    </div>
                </div>

                {provider._count && (
                    <p className="text-orange-400 text-xs font-bold mt-2">
                        {provider._count.meals} Meals Available
                    </p>
                )}
            </div>
        </Link>
    );
}