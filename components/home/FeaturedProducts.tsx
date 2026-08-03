import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

import { products } from "@/components/data/products";

export default function FeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <h2 className="mt-3 text-4xl font-black sm:text-5xl">
              Productos destacados
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-500">
              Conocé los modelos seleccionados de nuestra colección.
            </p>
          </div>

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
              <article
                key={product.id}
                className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute left-5 top-5 z-10">
                  <span className="rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
                    {product.badge}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={`Agregar ${product.name} a favoritos`}
                  className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 shadow-sm transition hover:scale-110 hover:bg-black hover:text-white"
                >
                  <Heart size={19} />
                </button>

                <Link href={`/producto/${product.id}`}>
                  <div className="relative h-[390px] overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-8 transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
                    {product.category}
                  </p>

                  <Link href={`/producto/${product.id}`}>
                    <h3 className="mt-2 text-2xl font-black transition group-hover:text-gray-600">
                      {product.name}
                    </h3>
                  </Link>

                  {product.rating > 0 && (
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-yellow-500">
                        ★★★★★
                      </span>

                      <span className="text-sm text-gray-500">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                  )}

                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm text-gray-500">
                        Precio
                      </p>

                      <p className="mt-1 text-2xl font-black">
                        {product.price !== null
                          ? `$${product.price.toLocaleString("es-AR")}`
                          : "Próximamente"}
                      </p>
                    </div>

                    <Link
                      href={`/producto/${product.id}`}
                      aria-label={`Ver ${product.name}`}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:scale-110 hover:bg-gray-800"
                    >
                      <ArrowUpRight size={21} />
                    </Link>
                  </div>

                  <Link
                    href={`/producto/${product.id}`}
                    className="mt-6 flex w-full items-center justify-center rounded-xl border border-black py-3 font-bold transition hover:bg-black hover:text-white"
                  >
                    Ver producto
                  </Link>
                </div>
              </article>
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