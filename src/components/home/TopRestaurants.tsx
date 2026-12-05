import Link from "next/link";
import { Star, MapPin, Clock, ArrowUpRight } from "lucide-react";

// Dummy Data
const restaurants = [
    {
        id: 1,
        name: "Kacchi Bhai",
        address: "Dhanmondi, Dhaka",
        rating: 4.9,
        time: "30-40 min",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
        logo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop",
        tags: ["Biryani", "Kacchi", "Mughlai"],
    },
    {
        id: 2,
        name: "Sultan's Dine",
        address: "Gulshan, Dhaka",
        rating: 4.7,
        time: "25-35 min",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
        logo: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=150&auto=format&fit=crop",
        tags: ["Turkish", "Kebab", "Fast Food"],
    },
    {
        id: 3,
        name: "Pizza Hut",
        address: "Banani, Dhaka",
        rating: 4.6,
        time: "20-30 min",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=800&auto=format&fit=crop",
        logo: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=150&auto=format&fit=crop",
        tags: ["Pizza", "Italian", "Fast Food"],
    },
];

export function TopRestaurants() {
    return (
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-950 transition-colors duration-300">
            <div className="container mx-auto px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16">

                {/* Section Header */}
                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-12 gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/70 dark:bg-orange-500/10 mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-orange-600 dark:text-orange-400">
                                Discover the best
                            </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                            Top Restaurants
                        </h2>
                    </div>
                    <Link
                        href="/restaurants"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-orange-200 dark:border-orange-500/20 text-sm font-bold text-orange-600 dark:text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
                    >
                        View All Restaurants
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </Link>
                </div>

                {/* Restaurants Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {restaurants.map((restaurant) => (
                        <Link
                            key={restaurant.id}
                            href={`/restaurants/${restaurant.id}`}
                            className="group relative rounded-[2rem] overflow-hidden h-[400px] shadow-lg hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] transition-all duration-500"
                        >

                            {/* Background Image */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={restaurant.image}
                                alt={restaurant.name}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            />

                            {/* Gradient Overlay (Text readability-র জন্য) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

                            {/* Top Badges */}
                            <div className="absolute top-5 left-5 right-5 flex justify-between items-start z-10">
                                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    {restaurant.rating}
                                </div>
                                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold shadow-lg">
                                    <Clock className="w-3.5 h-3.5" />
                                    {restaurant.time}
                                </div>
                            </div>

                            {/* Content Bottom (Restaurant Info) */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10">

                                <div className="flex items-center gap-3 mb-4">
                                    {/* Logo Image */}
                                    <div className="w-14 h-14 rounded-full border-2 border-white shadow-xl overflow-hidden shrink-0 bg-white">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={restaurant.logo}
                                            alt={`${restaurant.name} logo`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-white group-hover:text-orange-400 transition-colors">
                                            {restaurant.name}
                                        </h3>
                                        <div className="flex items-center gap-1 text-gray-300 text-sm mt-1 font-medium">
                                            <MapPin className="w-3.5 h-3.5" />
                                            {restaurant.address}
                                        </div>
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {restaurant.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-3 py-1 rounded-full font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Floating Arrow Icon (Visible on Hover) */}
                                <div className="absolute bottom-8 right-8 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg shadow-orange-500/40">
                                    <ArrowUpRight className="w-6 h-6 text-white" />
                                </div>
                            </div>

                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}