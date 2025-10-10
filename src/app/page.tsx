/**
 * Homepage - E-commerce B2B CAIXAFECHADA
 * Complete homepage with all sections in the correct order
 */

import TopBar from "@/components/home/top-bar";
import MainHeader from "@/components/home/main-header";
import NavigationMenu from "@/components/home/navigation-menu";
import HeroBanner from "@/components/home/hero-banner";
import DepartmentsNav from "@/components/home/departments-nav";
import ProductsSection from "@/components/home/products-section";
import PromoBanner from "@/components/home/promo-banner";
import PromoBannersGrid from "@/components/home/promo-banners-grid";
import CustomerSegments from "@/components/home/customer-segments";
import Advantages from "@/components/home/advantages";
import AboutSection from "@/components/home/about-section";
import LocationSection from "@/components/home/location-section";
import Newsletter from "@/components/home/newsletter";
import Footer from "@/components/home/footer";
import MobileBottomNav from "@/components/home/mobile-bottom-nav";

// Import mock data
import { featuredProducts, newProducts, benchProducts } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. Top Bar */}
      {/* <TopBar /> */}

      {/* 2. Main Header */}
      <MainHeader />

      {/* 3. Navigation Menu */}
      <NavigationMenu />

      {/* Main Content */}
      <main className="flex-1">
        {/* 4. Hero Banner */}
        <HeroBanner />

        {/* 5. Departments Navigation */}
        <DepartmentsNav />

        {/* 6. Featured Products Section */}
        <ProductsSection
          id="produtos-mais-procurados"
          title="Produtos mais procurados"
          subtitle="As melhores ofertas para você"
          products={featuredProducts}
        />

        {/* 7. Promo Banner - Novidades */}
        <PromoBanner />

        {/* 8. New Products Section */}
        <ProductsSection
          id="produtos-em-destaque"
          title="Produtos em destaque"
          subtitle="Lançamentos e novidades"
          products={newProducts}
        />

        {/* 9. Bench Products Section - Specific Category */}
        <ProductsSection
          id="ferramentas-de-bancada"
          title="Ferramentas de bancada para sua loja!"
          subtitle="Equipamentos profissionais de alta qualidade"
          products={benchProducts}
        />

        {/* 10. Promotional Banners Grid */}
        <PromoBannersGrid />

        {/* 11. Customer Segments / Testimonials */}
        <CustomerSegments />

        {/* 12. Advantages Section */}
        <Advantages />

        {/* 13. About Section */}
        <AboutSection />

        {/* 14. Location Section */}
        <LocationSection />

        {/* 15. Newsletter */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <MobileBottomNav />
    </div>
  );
}
