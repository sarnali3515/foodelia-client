
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
    UtensilsCrossed,
    User,
    Mail,
    Lock,
    Phone,
    Image as ImageIcon,
    Eye,
    EyeOff,
    ArrowRight,
    ShoppingBag,
    Store,
} from "lucide-react";

const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    phone: z.string().min(11, "Phone number must be at least 11 characters").optional().or(z.literal("")),
    image: z.string().url("Invalid image URL").optional().or(z.literal("")),
    role: z.enum(["CUSTOMER", "PROVIDER"]),
});

function RegisterFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const callbackUrl = searchParams.get("callbackUrl");

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            phone: "",
            image: "",
            role: "CUSTOMER",
        },
    });

    const selectedRole = watch("role");

    const getSafeCallbackUrl = () => {
        if (
            callbackUrl &&
            callbackUrl.startsWith("/") &&
            !callbackUrl.startsWith("//") &&
            !callbackUrl.startsWith("/login") &&
            !callbackUrl.startsWith("/register")
        ) {
            return callbackUrl;
        }

        return null;
    };

    const onSubmit = async (values: z.infer<typeof registerSchema>) => {
        setIsLoading(true);

        try {
            const { error } = await signUp.email({
                name: values.name,
                email: values.email,
                password: values.password,
                phone: values.phone || undefined,
                image: values.image || undefined,
                role: values.role,
            } as any);

            if (error) {
                toast.error(error.message || "Registration failed");
                return;
            }

            toast.success("Account created successfully!");

            const safeCallbackUrl = getSafeCallbackUrl();

            if (safeCallbackUrl) {
                router.replace(safeCallbackUrl);
            } else {
                router.replace("/");
            }

            router.refresh();
        } catch {
            toast.error("Something went wrong!");
        } finally {
            setIsLoading(false);
        }
    };

    const inputClass = (hasError: boolean) =>
        `h-10 pl-10 rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-orange-500 focus-visible:border-orange-400 transition-colors ${hasError ? "border-red-500 focus-visible:ring-red-500" : ""
        }`;

    const loginHref = callbackUrl
        ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "/login";

    return (
        <div className="w-full max-w-2xl rounded-2xl border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">

            {/* Brand */}
            <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                <div className="bg-orange-500 p-1.5 rounded-full text-white">
                    <UtensilsCrossed size={20} />
                </div>
                <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                    <span className="text-orange-500">Food</span>elia
                </span>
            </Link>

            {/* Header */}
            <div className="text-center mb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                    Create Your <span className="text-orange-500">Account.</span>
                </h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="name" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            Full Name <span className="text-orange-500">*</span>
                        </Label>
                        <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                            <Input
                                id="name"
                                placeholder="John Doe"
                                {...register("name")}
                                className={inputClass(!!errors.name)}
                            />
                        </div>
                        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="email" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            Email Address <span className="text-orange-500">*</span>
                        </Label>
                        <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                {...register("email")}
                                className={inputClass(!!errors.email)}
                            />
                        </div>
                        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                    <Label htmlFor="password" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        Password <span className="text-orange-500">*</span>
                    </Label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            {...register("password")}
                            className={`${inputClass(!!errors.password)} pr-11`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-orange-500"
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                </div>

                {/* Phone & Image */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="phone" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            Phone Number
                        </Label>
                        <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                            <Input
                                id="phone"
                                type="tel"
                                placeholder="01712345678"
                                {...register("phone")}
                                className={inputClass(!!errors.phone)}
                            />
                        </div>
                        {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="image" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                            Profile Image URL
                        </Label>
                        <div className="relative">
                            <ImageIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
                            <Input
                                id="image"
                                placeholder="https://example.com/image.png"
                                {...register("image")}
                                className={inputClass(!!errors.image)}
                            />
                        </div>
                        {errors.image && <p className="text-xs text-red-500">{errors.image.message}</p>}
                    </div>
                </div>

                {/* Role Selection */}
                <div className="space-y-2 pt-1">
                    <Label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        I want to join as <span className="text-orange-500">*</span>
                    </Label>

                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { value: "CUSTOMER", label: "Customer", desc: "I want to order", icon: ShoppingBag },
                            { value: "PROVIDER", label: "Provider", desc: "I want to sell", icon: Store },
                        ].map(({ value, label, desc, icon: Icon }) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() =>
                                    setValue("role", value as "CUSTOMER" | "PROVIDER", {
                                        shouldValidate: true,
                                    })
                                }
                                className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${selectedRole === value
                                    ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400"
                                    : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:border-orange-200 dark:hover:border-orange-500/50"
                                    }`}
                            >
                                <Icon className="w-5 h-5 shrink-0" />
                                <span>
                                    <span className="block text-sm font-bold">{label}</span>
                                    <span className="block text-[11px] opacity-75">{desc}</span>
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/20 transition-all group"
                >
                    {isLoading ? "Creating account..." : (
                        <span className="flex items-center justify-center gap-2">
                            Create Account
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                    )}
                </Button>
            </form>

            {/* Login Link */}
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                    href={loginHref}
                    className="text-orange-500 font-bold hover:text-orange-600 hover:underline underline-offset-4"
                >
                    Login here
                </Link>
            </div>
        </div>
    );
}

export function RegisterForm() {
    return (
        <Suspense
            fallback={
                <div className="w-full max-w-2xl h-96 rounded-2xl bg-white dark:bg-gray-900 animate-pulse" />
            }
        >
            <RegisterFormContent />
        </Suspense>
    );
}
