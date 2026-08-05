import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { products } from "@/components/data/products";
import ProductCard from "@/components/product/ProductCard";
import SectionTitle from "@/components/ui/SectionTitle";

export default function FeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            eyebrow="EXYN SPORTSWEAR"
            title="Productos destacados"
            description="Conocé los modelos seleccionados de nuestra colección."
          />

          <Link
            href="/camisetas"
            className="inline-flex w-fit items-center gap-2 border-b border-black pb-1 font-semibold transition hover:gap-3"
          >
            Ver catálogo completo
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-3xl border border-dashed border-gray-300 px-6 py-16 text-center">
            <h3 className="text-2xl font-bold">
              Próximamente
            </h3>

            <p className="mt-3 text-gray-500">
              Muy pronto vas a encontrar nuestros productos destacados.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}