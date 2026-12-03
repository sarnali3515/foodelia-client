"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

// Zod Validation Schema (phone and image optional)
const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    phone: z.string().min(11, "Phone number must be at least 11 characters").optional().or(z.literal("")),
    image: z.string().url("Invalid image URL").optional().or(z.literal("")),
    role: z.enum(["CUSTOMER", "PROVIDER"]),
});

export function RegisterForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            phone: "",
            image: "",
            role: "CUSTOMER"
        },
    });

    const selectedRole = watch("role");

    const onSubmit = async (values: z.infer<typeof registerSchema>) => {
        setIsLoading(true);
        try {
            // Better Auth- custom field (phone, image, role) 
            const { data, error } = await signUp.email({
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

            // role wise redirect
            if (values.role === "PROVIDER") router.push("/provider/dashboard");
            else router.push("/customer/dashboard");

        } catch (error) {
            toast.error("Something went wrong!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-md border">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create an Account</h1>
                <p className="text-sm text-gray-500 mt-2">Join FoodHub today</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name Field */}
                <div className="space-y-1">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        placeholder="John Doe"
                        {...register("name")}
                        className={errors.name ? "border-red-500" : ""}
                    />
                    {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                </div>

                {/* Email Field */}
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        placeholder="you@example.com"
                        {...register("email")}
                        className={errors.email ? "border-red-500" : ""}
                    />
                    {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="••••••"
                        {...register("password")}
                        className={errors.password ? "border-red-500" : ""}
                    />
                    {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
                </div>

                {/* Phone Field */}
                <div className="space-y-1">
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input
                        id="phone"
                        placeholder="01712345678"
                        {...register("phone")}
                        className={errors.phone ? "border-red-500" : ""}
                    />
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
                </div>

                {/* Image URL Field */}
                <div className="space-y-1">
                    <Label htmlFor="image">Profile Image URL (Optional)</Label>
                    <Input
                        id="image"
                        placeholder="https://example.com/image.png"
                        {...register("image")}
                        className={errors.image ? "border-red-500" : ""}
                    />
                    {errors.image && <p className="text-sm text-red-500">{errors.image.message}</p>}
                </div>

                {/* Role Selection */}
                <div className="space-y-1">
                    <Label htmlFor="role">Register As</Label>
                    <select
                        id="role"
                        {...register("role")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                        <option value="CUSTOMER">Customer (I want to order)</option>
                        <option value="PROVIDER">Provider (I want to sell)</option>
                    </select>
                    {errors.role && <p className="text-sm text-red-500">{errors.role.message}</p>}
                </div>

                <Button type="submit" className="w-full mt-2" disabled={isLoading}>
                    {isLoading ? "Creating account..." : "Register"}
                </Button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-medium hover:underline">
                    Login here
                </Link>
            </div>
        </div>
    );
}