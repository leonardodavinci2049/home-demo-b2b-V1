/**
 * Cart Page
 * Shopping cart page (to be implemented)
 */

import MainHeader from "@/components/home/main-header";
import Footer from "@/components/home/footer";

export default function CartPage() {
  return (
    <>
      <MainHeader />
      
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">Carrinho de Compras</h1>
          <p className="mt-4 text-muted-foreground">
            Página do carrinho em desenvolvimento...
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
