import { RestaurantCard } from "./RestaurantCard";

interface RestaurantsGridProps {
    searchQuery: string;
}

// Dummy Data 
const allProviders = [
    {
        id: "prov_1",
        restaurantName: "Kacchi Bhai",
        address: "Dhanmondi, Dhaka",
        logo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop",
        coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
        openingTime: "10:00 AM",
        closingTime: "11:00 PM",
        rating: 4.9,
        _count: { meals: 25 },
    },
    {
        id: "prov_2",
        restaurantName: "Sultan's Dine",
        address: "Gulshan, Dhaka",
        logo: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=150&auto=format&fit=crop",
        coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
        openingTime: "11:00 AM",
        closingTime: "10:00 PM",
        rating: 4.7,
        _count: { meals: 18 },
    },
    {
        id: "prov_3",
        restaurantName: "Pizza Hut",
        address: "Banani, Dhaka",
        logo: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=150&auto=format&fit=crop",
        coverImage: "https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=800&auto=format&fit=crop",
        openingTime: "12:00 PM",
        closingTime: "12:00 AM",
        rating: 4.6,
        _count: { meals: 32 },
    },
    {
        id: "prov_4",
        restaurantName: "Burger King",
        address: "Uttara, Dhaka",
        logo: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=150&auto=format&fit=crop",
        coverImage: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=800&auto=format&fit=crop",
        openingTime: "09:00 AM",
        closingTime: "11:30 PM",
        rating: 4.5,
        _count: { meals: 20 },
    },
];

export function RestaurantsGrid({ searchQuery }: RestaurantsGridProps) {
    // local search filter
    const filteredProviders = allProviders.filter((provider) =>
        provider.restaurantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        provider.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (filteredProviders.length === 0) {
        return (
            <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-gray-800">
                <div className="text-6xl mb-4">🏪</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No restaurants found!</h3>
                <p className="text-gray-500">Try searching with a different keyword.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            {filteredProviders.map((provider) => (
                <RestaurantCard key={provider.id} provider={provider} />
            ))}
        </div>
    );
}