import { PromoSection } from '@/components/home/PromoSection';
import { HeroSection, CategoriesSection, DiscountSection, ProductsSection, GenderBannerSection } from '@/components/home';


export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="min-h-[49vh] md:min-h-[55vh]">
        <HeroSection />
      </div>

      {/* Categories Section */}
      <div className="min-h-[31vh] md:min-h-[33vh]">
        <CategoriesSection />
      </div>

      {/* Gender Split Banner Section */}
      <GenderBannerSection />

      {/* Promo Section */}
      <PromoSection />

      <div className='space-y-15'>
        {/* Featured/Discount Products */}
        <DiscountSection />

        {/* All Products Section */}
        <ProductsSection />
      </div>
    </div>
  );
}
