"use client";

import { Suspense, useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyEmail, sendVerificationEmail, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
    UtensilsCrossed,
    MailCheck,
    MailX,
    Loader2,
    RefreshCw,
    ArrowRight,
} from "lucide-react";

type Status = "verifying" | "success" | "error" | "missing-token";

function VerifyEmailContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");
    const callbackUrl = searchParams.get("callbackUrl");

    const { data: session } = useSession();

    const [status, setStatus] = useState<Status>("verifying");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [resending, setResending] = useState(false);
    const [resendEmail, setResendEmail] = useState("");
    const [showResendForm, setShowResendForm] = useState(false);

    const hasVerified = useRef(false);

    const getSafeCallbackUrl = () => {
        if (
            callbackUrl &&
            callbackUrl.startsWith("/") &&
            !callbackUrl.startsWith("//") &&
            !callbackUrl.startsWith("/login") &&
            !callbackUrl.startsWith("/register") &&
            !callbackUrl.startsWith("/verify-email")
        ) {
            return callbackUrl;
        }
        return null;
    };

    useEffect(() => {
        if (hasVerified.current) return;
        hasVerified.current = true;

        if (!token) {
            setStatus("missing-token");
            return;
        }

        const run = async () => {
            try {
                const { error } = await verifyEmail({
                    query: { token },
                });

                if (error) {
                    setStatus("error");
                    setErrorMessage(
                        error.message ||
                        "Verification link is invalid or has expired."
                    );
                    return;
                }

                setStatus("success");
                toast.success("Email verified!");
            } catch (err: any) {
                setStatus("error");
                setErrorMessage(err?.message || "Something went wrong.");
            }
        };

        run();
    }, [token]);

    useEffect(() => {
        if (status !== "success") return;
        if (!session?.user) return;

        const target = getSafeCallbackUrl() || "/";

        const t = setTimeout(() => {
            router.replace(target);
        }, 1200);

        return () => clearTimeout(t);
    }, [status, session, router]);

    const handleResend = async (e: React.FormEvent) => {
        e.preventDefault();

        const email = resendEmail.trim();
        if (!email) {
            toast.error("Please enter your email");
            return;
        }

        setResending(true);
        try {
            const { error } = await sendVerificationEmail({
                email,
                callbackURL: getSafeCallbackUrl() || "/",
            });

            if (error) {
                toast.error(error.message || "Failed to resend verification email");
                return;
            }

            toast.success("Verification email sent! Check your inbox.");
            setShowResendForm(false);
        } catch {
            toast.error("Something went wrong!");
        } finally {
            setResending(false);
        }
    };

    const redirectTarget = getSafeCallbackUrl() || "/";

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

            {status === "verifying" && (
                <div className="flex flex-col items-center text-center py-6">
                    <Loader2 className="w-12 h-12 text-orange-500 animate-spin mb-4" />
                    <h1 className="text-xl font-extrabold text-gray-950 dark:text-white">
                        Verifying your email...
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Please wait a moment.
                    </p>
                </div>
            )}

            {status === "success" && (
                <div className="flex flex-col items-center text-center py-2">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/15 flex items-center justify-center mb-4">
                        <MailCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h1 className="text-2xl font-extrabold text-gray-950 dark:text-white">
                        Email <span className="text-green-500">verified!</span>
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                        {session?.user
                            ? "You're logged in. Redirecting..."
                            : "Your account is active. Redirecting..."}
                    </p>

                    <Link href={redirectTarget} className="mt-6 w-full">
                        <Button className="w-full h-11 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm">
                            <span className="flex items-center justify-center gap-2">
                                Continue
                                <ArrowRight className="w-4 h-4" />
                            </span>
                        </Button>
                    </Link>
                </div>
            )}

            {status === "missing-token" && (
                <div className="flex flex-col items-center text-center py-2">
                    <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/15 flex items-center justify-center mb-4">
                        <MailX className="w-8 h-8 text-red-500" />
                    </div>
                    <h1 className="text-xl font-extrabold text-gray-950 dark:text-white">
                        Invalid verification link
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                        The link is missing a verification token. Use the link from
                        your email or request a new one.
                    </p>
                    <Button
                        onClick={() => setShowResendForm(true)}
                        variant="outline"
                        className="mt-5 h-11 rounded-xl border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400 font-bold text-sm hover:bg-orange-50 dark:hover:bg-orange-500/10"
                    >
                        <span className="flex items-center gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Resend verification email
                        </span>
                    </Button>
                </div>
            )}

            {status === "error" && (
                <div className="flex flex-col items-center text-center py-2">
                    <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/15 flex items-center justify-center mb-4">
                        <MailX className="w-8 h-8 text-red-500" />
                    </div>
                    <h1 className="text-xl font-extrabold text-gray-950 dark:text-white">
                        Verification failed
                    </h1>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                        {errorMessage}
                    </p>
                    <Button
                        onClick={() => setShowResendForm(true)}
                        variant="outline"
                        className="mt-5 h-11 rounded-xl border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400 font-bold text-sm hover:bg-orange-50 dark:hover:bg-orange-500/10"
                    >
                        <span className="flex items-center gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Resend verification email
                        </span>
                    </Button>
                </div>
            )}

            {showResendForm && (
                <form
                    onSubmit={handleResend}
                    className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800 space-y-3"
                >
                    <label
                        htmlFor="resend-email"
                        className="block text-xs font-bold text-gray-700 dark:text-gray-300"
                    >
                        Your email address
                    </label>
                    <input
                        id="resend-email"
                        type="email"
                        value={resendEmail}
                        onChange={(e) => setResendEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400"
                    />
                    <Button
                        type="submit"
                        disabled={resending}
                        className="w-full h-11 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm"
                    >
                        {resending ? "Sending..." : "Send verification email"}
                    </Button>
                </form>
            )}
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-gray-950">
            <Suspense
                fallback={
                    <div className="w-full max-w-lg h-96 rounded-2xl bg-white dark:bg-gray-900 animate-pulse" />
                }
            >
                <VerifyEmailContent />
            </Suspense>
        </div>
    );
}