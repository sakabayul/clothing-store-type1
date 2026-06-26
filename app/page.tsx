import { PromoSection } from '@/components/home/PromoSection';
import { HeroSection, CategoriesSection, DiscountSection, ProductsSection } from '@/components/home';

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <CategoriesSection />

      {/* Promo Section */}
      <PromoSection />

      {/* Featured/Discount Products */}
      <DiscountSection />

      {/* All Products Section */}
      <ProductsSection />
    </div>
  );
}
