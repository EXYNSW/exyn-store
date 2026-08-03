import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/components/data/products";

export default function ShortsPage() {
  const shorts = products.filter(
    (product) => product.category === "shorts"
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
            Shorts
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-gray-600">
            Próximamente incorporaremos nuestra colección de shorts deportivos.
          </p>
        </div>
      </section>

      <ProductGrid products={shorts} />

      <Footer />
    </>
  );
}