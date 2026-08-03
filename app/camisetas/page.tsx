import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/components/data/products";

export default function CamisetasPage() {
  const camisetas = products.filter(
    (product) => product.category === "camisetas"
  );

  return (
    <>
      <Header />

      <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
            EXYN SPORTSWEAR
          </p>

          <h1 className="mt-4 text-5xl font-black">
            Camisetas
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            Descubrí nuestra colección de camisetas importadas, confeccionadas con materiales premium.
          </p>

        </div>
      </section>

      <ProductGrid products={camisetas} />

      <Footer />
    </>
  );
}