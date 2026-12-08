
import {
    ArrowRight,
    Clock,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const contactInfo = [
    {
        icon: Phone,
        title: "Call Us",
        description: "Talk to our support team",
        value: "+880 1234-567890",
        href: "tel:+8801234567890",
    },
    {
        icon: Mail,
        title: "Email Us",
        description: "Send us your questions",
        value: "support@foodelia.com",
        href: "mailto:support@foodelia.com",
    },
    {
        icon: MapPin,
        title: "Our Location",
        description: "Come visit our office",
        value: "Chattogram, Bangladesh",
        href: "https://maps.google.com/?q=Chattogram+Bangladesh",
    },
];

const faqs = [
    {
        question: "How can I track my order?",
        answer: "You can track your order from your customer dashboard under the My Orders section.",
    },
    {
        question: "What should I do if my order is delayed?",
        answer: "Contact our support team with your order details, and we will help you resolve the issue.",
    },
    {
        question: "Can I cancel an order?",
        answer: "Orders can be cancelled while they are still in the placed status.",
    },
    {
        question: "How can I become a restaurant partner?",
        answer: "Register as a provider on Foodelia to get started with your restaurant partnership.",
    },
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#FDFBF7] dark:bg-gray-950 transition-colors duration-300">

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-20 sm:pt-18 sm:pb-24">
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-orange-200/30 dark:bg-orange-500/5 blur-3xl" />
                <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-orange-100/40 dark:bg-orange-500/5 blur-3xl" />

                <div className="relative container mx-auto px-4 lg:px-12 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-6">
                        <MessageCircle size={16} />
                        We'd love to hear from you
                    </div>

                    <h1 className="max-w-3xl mx-auto text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
                        Let's Start a{" "}
                        <span className="text-orange-500">Conversation</span>
                    </h1>


                </div>
            </section>

            {/* Contact Content */}
            <section className="container mx-auto px-4 lg:px-12 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

                    {/* Contact Information */}
                    <div className="lg:col-span-5 space-y-6">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-3">
                                Get in touch
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                                We're here to help
                            </h2>


                        </div>

                        <div className="space-y-4">
                            {contactInfo.map((item) => (
                                <a
                                    key={item.title}
                                    href={item.href}
                                    target={item.title === "Our Location" ? "_blank" : undefined}
                                    rel={item.title === "Our Location" ? "noopener noreferrer" : undefined}
                                    className="group flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-orange-200 dark:hover:border-orange-500/30 shadow-sm hover:shadow-md transition-all duration-300"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                                        <item.icon size={21} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-gray-900 dark:text-white">
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                                            {item.description}
                                        </p>

                                        <p className="text-sm font-semibold text-orange-500 mt-1 truncate">
                                            {item.value}
                                        </p>
                                    </div>

                                    <ArrowRight
                                        size={18}
                                        className="text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"
                                    />
                                </a>
                            ))}
                        </div>

                        {/* Support Hours */}
                        <div className="p-5 rounded-2xl bg-gray-900 dark:bg-gray-900 border border-gray-800 text-white relative overflow-hidden">
                            <div className="absolute -right-8 -bottom-10 w-36 h-36 rounded-full bg-orange-500/10 blur-2xl" />

                            <div className="relative flex items-start gap-4">
                                <div className="w-11 h-11 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0">
                                    <Clock size={21} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-white">
                                        Support Hours
                                    </h3>

                                    <p className="text-sm text-gray-400 mt-1">
                                        Monday – Sunday
                                    </p>

                                    <p className="text-sm font-semibold text-orange-400 mt-1">
                                        Available 24/7
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-7">
                        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_10px_50px_rgba(0,0,0,0.04)] dark:shadow-none">
                            <div className="mb-8">
                                <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-500 mb-5">
                                    <Headphones size={23} />
                                </div>

                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                    Send us a message
                                </h2>


                            </div>

                            <form className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label
                                            htmlFor="name"
                                            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                        >
                                            Your Name
                                        </label>

                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Enter your name"
                                            required
                                            className="w-full h-12 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/10 transition-all placeholder:text-gray-400"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label
                                            htmlFor="email"
                                            className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                        >
                                            Email Address
                                        </label>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            required
                                            className="w-full h-12 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/10 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="subject"
                                        className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                    >
                                        Subject
                                    </label>

                                    <input
                                        id="subject"
                                        name="subject"
                                        type="text"
                                        placeholder="What is this about?"
                                        required
                                        className="w-full h-12 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/10 transition-all placeholder:text-gray-400"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="message"
                                        className="text-sm font-semibold text-gray-700 dark:text-gray-300"
                                    >
                                        Your Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={6}
                                        placeholder="Tell us how we can help you..."
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/10 transition-all resize-none placeholder:text-gray-400"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full sm:w-auto h-12 px-8 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/20 transition-all"
                                >
                                    Send Message
                                    <Send size={17} className="ml-2" />
                                </Button>

                                <p className="text-xs text-gray-400 dark:text-gray-500">
                                    Your information will only be used to respond
                                    to your inquiry.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800 py-20">
                <div className="container mx-auto px-4 lg:px-12">
                    <div className="max-w-2xl mx-auto text-center mb-12">
                        <p className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-3">
                            FAQs
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
                            Frequently Asked Questions
                        </h2>

                        <p className="mt-4 text-gray-500 dark:text-gray-400">
                            Quick answers to some common questions about Foodelia.
                        </p>
                    </div>

                    <Accordion className="max-w-3xl mx-auto space-y-3">
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={faq.question}
                                value={`item-${index}`}
                                className="border border-gray-100 dark:border-gray-800 rounded-xl px-5 bg-[#FDFBF7] dark:bg-gray-950 data-[open]:border-orange-200 dark:data-[open]:border-orange-500/30"
                            >
                                <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-gray-900 dark:text-white hover:text-orange-500 hover:no-underline py-5">
                                    {faq.question}
                                </AccordionTrigger>

                                <AccordionContent className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed pb-5">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </section>

            {/* Map Section */}
            <section className="bg-[#FDFBF7] dark:bg-gray-950 py-16 sm:py-20">
                <div className="container mx-auto px-4 lg:px-12">
                    <div className="text-center mb-10">
                        <p className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-3">
                            Find Us
                        </p>

                        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white">
                            Visit Our <span className="text-orange-500">Location</span>
                        </h2>

                        <p className="mt-4 text-gray-500 dark:text-gray-400">
                            We'd love to connect with you. Find us on the map below.
                        </p>
                    </div>

                    <div className="max-w-6xl mx-auto overflow-hidden rounded-3xl border border-gray-200 dark:border-gray-800 shadow-lg shadow-gray-200/30 dark:shadow-none">
                        <iframe
                            title="Foodelia Location - 2 No. Gate, Chattogram"
                            src="https://maps.google.com/maps?q=2%20No.%20Gate%2C%20Chattogram%2C%20Bangladesh&z=17&output=embed"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>

                    <div className="max-w-6xl mx-auto mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center text-orange-500">
                                <MapPin size={20} />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">
                                    Foodelia
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    2 No. Gate, Chattogram, Bangladesh
                                </p>
                            </div>
                        </div>

                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Chattogram%2C+Bangladesh"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors"
                        >
                            Get Directions
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
