
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
    UtensilsCrossed,
    Sun,
    Moon,
    Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const { theme, setTheme } = useTheme();
    const pathname = usePathname();
    const router = useRouter();

    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMounted(true);

        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        // Initial check
        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const query = searchQuery.trim();

        if (!query) return;

        router.push(`/meals?search=${encodeURIComponent(query)}`);
    };

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Meals", href: "/meals" },
        { name: "Restaurants", href: "/restaurants" },
        { name: "Offers", href: "/offers" },
    ];

    const isActive = (href: string) => {
        if (href === "/") {
            return pathname === "/";
        }

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <nav
            className={`
                fixed top-0 left-0 right-0 z-50
                py-4
                transition-all duration-300 ease-in-out
                ${scrolled
                    ? "bg-white/80 dark:bg-gray-950/70 backdrop-blur-xl"
                    : "bg-transparent border-b border-transparent shadow-none"
                }
            `}
        >
            <div className="container mx-auto px-4 lg:px-12 flex items-center justify-between gap-4">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 shrink-0">
                    <div className="bg-orange-500 p-1.5 rounded-full text-white">
                        <UtensilsCrossed size={20} />
                    </div>

                    <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                        <span className="text-orange-500">Food</span>elia
                    </span>
                </Link>

                {/* Middle Navigation Links */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    {navLinks.map((link) => {
                        const active = isActive(link.href);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`
                                    text-sm 2xl:text-lg font-semibold pb-1 border-b-2 transition-colors duration-200
                                    ${active
                                        ? "text-orange-500 border-orange-500"
                                        : "text-gray-900 dark:text-gray-200 border-transparent hover:text-orange-500 dark:hover:text-orange-400"
                                    }
                                `}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2 sm:gap-3">

                    {/* Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="hidden lg:flex items-center w-48 xl:w-56 2xl:w-64 h-10 px-3 rounded-full bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-500/10 transition-all duration-200"
                    >
                        <Search
                            size={17}
                            className="text-gray-400 shrink-0"
                        />

                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search meals..."
                            aria-label="Search meals"
                            className="w-full min-w-0 bg-transparent outline-none border-none px-2 text-sm text-gray-800 dark:text-gray-200 placeholder:text-gray-400"
                        />
                    </form>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        disabled={!mounted}
                        aria-label="Toggle theme"
                        title="Toggle theme"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-gray-100 dark:hover:bg-white/10 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                        {mounted && (
                            theme === "dark" ? (
                                <Sun size={18} className="text-orange-400" />
                            ) : (
                                <Moon size={18} className="text-gray-700 dark:text-gray-300" />
                            )
                        )}
                    </button>

                    {/* Auth Buttons */}
                    <Link href="/login">
                        <Button
                            variant="outline"
                            className="text-sm 2xl:text-[16px] rounded-full px-4 sm:px-6 border-gray-200 dark:border-white/20 bg-transparent text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-50 dark:hover:bg-white/10 hover:text-orange-500 hover:border-orange-500 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-colors cursor-pointer"
                        >
                            Login
                        </Button>
                    </Link>

                    <Link href="/register">
                        <Button className="text-sm 2xl:text-[16px] rounded-full px-4 sm:px-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold cursor-pointer">
                            Register
                        </Button>
                    </Link>
                </div>

            </div>
        </nav>
    );
}

function ArrowRightIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}
