import { Categories } from "@/components/home/Categories";
import { FeaturedMeals } from "@/components/home/FeaturedMeals";
import { Hero } from "@/components/home/Hero";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedMeals />
    </main>
  );
}