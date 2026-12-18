
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signUp, signIn, sendVerificationEmail } from "@/lib/auth-client";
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
    MailCheck,
    RefreshCw,
} from "lucide-react";

const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    phone: z
        .string()
        .regex(/^01[3-9]\d{8}$/, "Enter a valid 11-digit Bangladeshi phone number")
        .optional()
        .or(z.literal("")),
    image: z.string().url("Invalid image URL").optional().or(z.literal("")),
    role: z.enum(["CUSTOMER", "PROVIDER"]),
});

type RegisterValues = z.infer<typeof registerSchema>;

function RegisterFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [verificationSentTo, setVerificationSentTo] = useState<string | null>(null);
    const [resending, setResending] = useState(false);

    const callbackUrl = searchParams.get("callbackUrl");

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<RegisterValues>({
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

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);

        try {
            const { error } = await signIn.social({
                provider: "google",
                callbackURL: `${window.location.origin}${getSafeCallbackUrl() || "/"}`,
            });

            if (error) {
                toast.error(error.message || "Google login failed");
                setIsGoogleLoading(false);
            }
        } catch {
            toast.error("Something went wrong!");
            setIsGoogleLoading(false);
        }
    };

    const onSubmit = async (values: RegisterValues) => {
        setIsLoading(true);

        try {
            const { data, error } = await signUp.email({
                name: values.name,
                email: values.email,
                password: values.password,
                phone: values.phone || undefined,
                image: values.image || undefined,
                role: values.role,
                callbackURL: getSafeCallbackUrl() || "/",
            } as any);

            if (error) {
                const message = error.message || "Registration failed";

                if (
                    message.toLowerCase().includes("already") ||
                    message.toLowerCase().includes("exists")
                ) {
                    toast.error("This email is already registered. Try logging in.");
                } else {
                    toast.error(message);
                }
                return;
            }

            setVerificationSentTo(values.email);
            toast.success("Account created! Please check your email to verify.");
        } catch (err: any) {
            toast.error(err?.message || "Something went wrong!");
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendVerification = async () => {
        if (!verificationSentTo) return;

        setResending(true);
        try {
            const { error } = await sendVerificationEmail({
                email: verificationSentTo,
                callbackURL: getSafeCallbackUrl() || "/",
            });

            if (error) {
                toast.error(error.message || "Failed to resend verification email");
                return;
            }

            toast.success("Verification email sent again!");
        } catch {
            toast.error("Something went wrong!");
        } finally {
            setResending(false);
        }
    };

    const inputClass = (hasError: boolean) =>
        `h-10 pl-10 rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-orange-500 focus-visible:border-orange-400 transition-colors ${hasError ? "border-red-500 focus-visible:ring-red-500" : ""
        }`;

    const loginHref = callbackUrl
        ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "/login";

    // ---------- Verification pending screen ----------
    if (verificationSentTo) {
        return (
            <div className="w-full max-w-2xl rounded-2xl border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7 sm:p-9 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">
                <Link href="/" className="flex items-center justify-center gap-2 mb-6">
                    <div className="bg-orange-500 p-1.5 rounded-full text-white">
                        <UtensilsCrossed size={20} />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                        <span className="text-orange-500">Food</span>elia
                    </span>
                </Link>

                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-500/15 flex items-center justify-center mb-4">
                        <MailCheck className="w-8 h-8 text-orange-500" />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                        Check your <span className="text-orange-500">email</span>
                    </h1>

                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 max-w-md">
                        We&apos;ve sent a verification link to{" "}
                        <span className="font-bold text-gray-900 dark:text-white">
                            {verificationSentTo}
                        </span>
                        . Click the link to activate your account.
                    </p>

                    <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 max-w-md">
                        Didn&apos;t receive it? Check spam or resend below.
                    </p>

                    <div className="mt-6 w-full max-w-sm space-y-3">
                        <Button
                            type="button"
                            onClick={handleResendVerification}
                            disabled={resending}
                            variant="outline"
                            className="w-full h-11 rounded-xl border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400 font-bold text-sm hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-colors"
                        >
                            {resending ? (
                                <span className="flex items-center gap-2">
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                    Sending...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <RefreshCw className="w-4 h-4" />
                                    Resend verification email
                                </span>
                            )}
                        </Button>

                    </div>
                </div>
            </div>
        );
    }

    // ---------- Registration form ----------
    return (
        <div className="w-full mt-12 max-w-2xl rounded-2xl border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">

            <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                <div className="bg-orange-500 p-1.5 rounded-full text-white">
                    <UtensilsCrossed size={20} />
                </div>
                <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                    <span className="text-orange-500">Food</span>elia
                </span>
            </Link>

            <div className="text-center mb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white tracking-tight">
                    Create Your <span className="text-orange-500">Account.</span>
                </h1>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                    You&apos;ll need to verify your email to activate your account.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">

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
                                inputMode="numeric"
                                placeholder="01XXXXXXXXX"
                                maxLength={11}
                                {...register("phone", {
                                    onChange: (e) => {
                                        e.target.value = e.target.value.replace(/\D/g, "").slice(0, 11);
                                    },
                                })}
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

                <Button
                    type="submit"
                    disabled={isLoading || isGoogleLoading}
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

            <div className="relative flex items-center my-4">
                <div className="grow border-t border-gray-200 dark:border-gray-700" />
                <span className="px-4 text-xs font-medium text-gray-400 dark:text-gray-500">
                    OR CONTINUE WITH
                </span>
                <div className="grow border-t border-gray-200 dark:border-gray-700" />
            </div>

            <Button
                type="button"
                variant="outline"
                onClick={handleGoogleLogin}
                disabled={isGoogleLoading || isLoading}
                className="w-full h-11 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            >
                {isGoogleLoading ? (
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                ) : (
                    <svg
                        className="w-5 h-5 mr-2"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                    >
                        <path
                            fill="#EA4335"
                            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                            transform="translate(0 4)"
                        />
                        <path
                            fill="#4285F4"
                            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.27 5.64c4.25-3.92 7.51-9.69 7.51-17.29Z"
                        />
                        <path
                            fill="#FBBC05"
                            d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"
                            transform="translate(0 4)"
                        />
                        <path
                            fill="#34A853"
                            d="M24 48c6.47 0 11.9-2.13 15.86-5.81l-7.27-5.64c-2.02 1.35-4.6 2.15-8.59 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                            transform="translate(0 -4)"
                        />
                    </svg>
                )}

                {isGoogleLoading ? "Connecting..." : "Continue with Google"}
            </Button>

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
