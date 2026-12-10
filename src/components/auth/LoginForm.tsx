"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "@/lib/auth-client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Eye, EyeOff, Mail, Lock, UtensilsCrossed } from "lucide-react";

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

function LoginFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, role, isLoading: authLoading } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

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

    const onSubmit = async (values: z.infer<typeof loginSchema>) => {
        setIsLoading(true);
        try {
            const { data, error } = await signIn.email({
                email: values.email,
                password: values.password,
            });

            if (error) {
                toast.error(error.message || "Invalid credentials");
                return;
            }

            toast.success("Logged in successfully!");

            const callbackUrl = searchParams.get("callbackUrl");

            if (callbackUrl) {
                router.push(callbackUrl);
            } else {
                router.replace("/");
            }
            router.refresh();
        } catch (error) {
            toast.error("Something went wrong!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-orange-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7 sm:p-9 shadow-[0_20px_60px_-20px_rgba(249,115,22,0.15)] dark:shadow-black/30 transition-colors duration-300">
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
                        disabled={isLoading}
                        className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 group"
                    >
                        {isLoading ? "Logging in..." : "Login"}
                    </Button>
                </form>

                <div className="mt-7 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400">
                    Don't have an account?{" "}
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