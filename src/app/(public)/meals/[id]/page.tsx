import { MealDetails } from "@/components/meals/MealDetails";

export default async function MealDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;

    return <MealDetails id={resolvedParams.id} />;
}