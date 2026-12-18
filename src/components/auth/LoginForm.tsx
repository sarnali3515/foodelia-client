
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn, sendVerificationEmail } from "@/lib/auth-client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    UtensilsCrossed,
    MailCheck,
    RefreshCw,
} from "lucide-react";

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

function LoginFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, role, isLoading: authLoading } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
    const [resending, setResending] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" },
    });

    useEffect(() => {
        if (!authLoading && user) {
            const callbackUrl = searchParams.get("callbackUrl");

            if (callbackUrl) {
                router.replace(callbackUrl);
            } else {
                if (role === "ADMIN") router.replace("/admin/dashboard");
                else if (role === "PROVIDER") router.replace("/provider/dashboard");
                else router.replace("/customer/dashboard");
            }
        }
    }, [user, role, authLoading, router, searchParams]);

    const callbackUrl = searchParams.get("callbackUrl");

    const loginHref = callbackUrl
        ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "/login";

    const onSubmit = async (values: z.infer<typeof loginSchema>) => {
        setIsLoading(true);

        try {
            const { error } = await signIn.email({
                email: values.email,
                password: values.password,
            });

            if (error) {
                // Email not verified → backend already sent a fresh verification email
                if (
                    error.code === "EMAIL_NOT_VERIFIED" ||
                    error.status === 403
                ) {
                    setUnverifiedEmail(values.email);

                    return;
                }

                toast.error(error.message || "Invalid credentials");
                return;
            }

            toast.success("Logged in successfully!");

            if (callbackUrl) {
                router.push(callbackUrl);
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

    const handleGoogleLogin = async () => {
        setIsGoogleLoading(true);

        try {
            const { error } = await signIn.social({
                provider: "google",
                callbackURL: `${window.location.origin}${callbackUrl || "/"}`,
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

    const handleResend = async () => {
        if (!unverifiedEmail) return;

        setResending(true);

        try {
            const { error } = await sendVerificationEmail({
                email: unverifiedEmail,
                callbackURL: callbackUrl || "/verify-email",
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

    // ---------- Verification pending screen (same as register) ----------
    if (unverifiedEmail) {
        return (
            <div className="w-full max-w-lg rounded-2xl border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7 sm:p-9 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">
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
                        Your email is not verified yet. We&apos;ve sent a new
                        verification link to{" "}
                        <span className="font-bold text-gray-900 dark:text-white">
                            {unverifiedEmail}
                        </span>
                        . Click the link to activate your account.
                    </p>

                    <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 max-w-md">
                        Didn&apos;t receive it? Check spam or resend below.
                    </p>

                    <div className="mt-6 w-full max-w-sm space-y-3">
                        <Button
                            type="button"
                            onClick={handleResend}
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

    // ---------- Login form ----------
    return (
        <div className="relative mt-18 w-full max-w-lg overflow-hidden rounded-[2rem] border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7 sm:p-9 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">
            <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-orange-100/60 dark:bg-orange-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-orange-50 dark:bg-orange-500/5 blur-3xl pointer-events-none" />

            <div className="relative">
                <div className="text-center mb-8">
                    <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                        <div className="bg-orange-500 p-1.5 rounded-full text-white">
                            <UtensilsCrossed size={20} />
                        </div>
                        <span className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                            <span className="text-orange-500">Food</span>elia
                        </span>
                    </Link>

                    <span className="text-xs font-extrabold tracking-[0.2em] uppercase text-orange-500">
                        Welcome Back
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white tracking-tight mt-2">
                        Login
                    </h1>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-bold text-gray-700 dark:text-gray-300">
                            Email Address
                        </Label>

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />

                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                {...register("email")}
                                className={`h-12 pl-11 rounded-xl bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-orange-500 focus-visible:border-orange-400 transition-all ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            />
                        </div>

                        {errors.email && (
                            <p className="text-xs font-medium text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password" className="text-sm font-bold text-gray-700 dark:text-gray-300">
                                Password
                            </Label>
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />

                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password")}
                                className={`h-12 pl-11 pr-12 rounded-xl bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-orange-500 focus-visible:border-orange-400 transition-all ${errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-orange-500 transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="text-xs font-medium text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading || isGoogleLoading}
                        className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 group"
                    >
                        {isLoading ? "Logging in..." : "Login"}
                    </Button>
                </form>

                <div className="relative flex items-center my-6">
                    <div className="flex-grow border-t border-gray-200 dark:border-gray-700" />
                    <span className="px-4 text-xs font-medium text-gray-400 dark:text-gray-500">
                        OR CONTINUE WITH
                    </span>
                    <div className="flex-grow border-t border-gray-200 dark:border-gray-700" />
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    disabled={isGoogleLoading || isLoading}
                    className="w-full h-12 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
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

                <div className="mt-7 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
                    Don&apos;t have an account?{" "}
                    <Link
                        href="/register"
                        className="text-orange-500 font-bold hover:text-orange-600 hover:underline underline-offset-4 transition-colors"
                    >
                        Create an account
                    </Link>
                </div>
            </div>
        </div>
    );
}

export function LoginForm() {
    return (
        <Suspense fallback={<div className="w-full max-w-lg h-125 flex items-center justify-center bg-white dark:bg-gray-900 rounded-[2rem]">Loading...</div>}>
            <LoginFormContent />
        </Suspense>
    );
}
