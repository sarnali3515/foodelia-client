import { Categories } from "@/components/home/Categories";
import { FeaturedMeals } from "@/components/home/FeaturedMeals";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { TopRestaurants } from "@/components/home/TopRestaurants";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedMeals />
      <TopRestaurants />
      <HowItWorks />
      <Testimonials />
    </main>
  );
}