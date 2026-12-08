
import Link from "next/link";
import {
    UtensilsCrossed,
    MapPin,
    Phone,
    Mail,
    ArrowUpRight,
} from "lucide-react";

const footerLinks = [
    {
        title: "Explore",
        links: [
            { name: "Home", href: "/" },
            { name: "Explore Meals", href: "/meals" },
            { name: "Restaurants", href: "/restaurants" },
            { name: "About Us", href: "#" },
            { name: "Our Blog", href: "#" },
        ],
    },
    {
        title: "Customer Support",
        links: [
            { name: "My Account", href: "/customer/dashboard" },
            { name: "My Orders", href: "/customer/orders" },
            { name: "My Cart", href: "/cart" },
            { name: "FAQs", href: "/contact" },
            { name: "Contact Us", href: "/contact" },
        ],
    },
];

const socialLinks = [
    {
        name: "Facebook",
        href: "https://facebook.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.25 h-4.25">
                <path d="M13.5 21v-8.2h2.8l.42-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14c-.3-.04-1.33-.14-2.54-.14-2.52 0-4.26 1.54-4.26 4.37V9.6H7.15v3.2H10V21h3.5Z" />
            </svg>
        ),
    },
    {
        name: "Instagram",
        href: "https://instagram.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4.25 h-4.25">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        name: "X",
        href: "https://x.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.58L5.4 22H2.27l7.25-8.3L1.8 2h6.4l4.43 6.95L18.9 2Zm-1.1 17.9h1.73L7.27 4H5.4l12.4 15.9Z" />
            </svg>
        ),
    },
    {
        name: "YouTube",
        href: "https://youtube.com",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.25 h-4.25">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>
        ),
    },
];

export function Footer() {
    return (
        <footer className="relative isolate overflow-hidden border-t border-white/10 transition-colors duration-300">

            {/* Background Image */}
            <div
                className="absolute inset-0 -z-20 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://ixymyhazbhztpjnlxmbd.supabase.co/storage/v1/object/images/generated/entregador-pizza-motocicleta-650.webp')",
                    backgroundPosition: "center 45%",
                }}
            />

            {/* Dark Overlay - Light Mode */}
            <div className="absolute inset-0 -z-10 bg-linear-to-br from-gray-900/90 via-gray-950/85 to-black/90 dark:hidden" />

            {/* Dark Overlay - Dark Mode */}
            <div className="absolute inset-0 -z-10 hidden dark:block bg-linear-to-br from-gray-950/95 via-black/90 to-gray-900/95" />

            <div className="container mx-auto px-4 lg:px-12">

                {/* Main Footer */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 sm:gap-10 lg:gap-16 py-12 sm:py-14 lg:py-16">

                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20">
                                <UtensilsCrossed size={20} />
                            </div>

                            <span className="text-2xl font-black tracking-tight text-white">
                                <span className="text-orange-500">Food</span>elia
                            </span>
                        </Link>

                        <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
                            Bringing your favorite flavors closer to you.
                            Discover delicious meals and enjoy convenient
                            food delivery with Foodelia.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-2.5 mt-6">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/15 bg-white/5 text-gray-300 hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all duration-200"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerLinks.map((group) => (
                        <div key={group.title}>
                            <h3 className="text-sm font-bold text-white mb-6">
                                {group.title}
                            </h3>

                            <ul className="space-y-4">
                                {group.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-300 hover:text-orange-400 transition-colors duration-200"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Information */}
                    <div className="col-span-2 lg:col-span-1">
                        <h3 className="text-sm font-bold text-white mb-6">
                            Get in Touch
                        </h3>

                        <div className="space-y-5">

                            <div className="flex items-start gap-3">
                                <MapPin
                                    size={17}
                                    className="mt-0.5 text-orange-500 shrink-0"
                                />

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Our Location
                                    </p>
                                    <p className="text-sm text-gray-300 mt-1 leading-6">
                                        2 No. Gate, Chattogram, Bangladesh
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone
                                    size={17}
                                    className="mt-0.5 text-orange-500 shrink-0"
                                />

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Phone Number
                                    </p>
                                    <a
                                        href="tel:+8801234567890"
                                        className="text-sm text-gray-300 mt-1 inline-block hover:text-orange-400 transition-colors"
                                    >
                                        +880 1234-567890
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail
                                    size={17}
                                    className="mt-0.5 text-orange-500 shrink-0"
                                />

                                <div>
                                    <p className="text-sm font-medium text-white">
                                        Email Address
                                    </p>
                                    <a
                                        href="mailto:support@foodelia.com"
                                        className="text-sm text-gray-300 mt-1 inline-block hover:text-orange-400 transition-colors"
                                    >
                                        support@foodelia.com
                                    </a>
                                </div>
                            </div>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors pt-1"
                            >
                                Contact our team
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="border-t border-white/15 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                    <p className="text-xs sm:text-sm text-gray-400 text-center">
                        © {new Date().getFullYear()} Foodelia. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <Link
                            href="/privacy-policy"
                            className="text-xs sm:text-sm text-gray-400 hover:text-orange-400 transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/terms"
                            className="text-xs sm:text-sm text-gray-400 hover:text-orange-400 transition-colors"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
