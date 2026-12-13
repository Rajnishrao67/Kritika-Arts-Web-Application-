import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoryMosaic } from "@/components/home/CategoryMosaic";
import {
  DeityStrip,
  FeaturedProductsSection,
  FestivalBanner,
} from "@/components/home/HomeSections";
import { SanctumEditorial } from "@/components/home/SanctumEditorial";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <CategoryMosaic />
      <FeaturedProductsSection />
      <DeityStrip />
      <FestivalBanner />
      <SanctumEditorial />
    </>
  );
}
