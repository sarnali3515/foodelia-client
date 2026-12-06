import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegisterPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
            <RegisterForm />
        </div>
    );
}