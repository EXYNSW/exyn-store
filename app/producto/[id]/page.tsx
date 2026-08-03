import Image from "next/image";
import { notFound } from "next/navigation";

import { products } from "@/components/data/products";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Imagen */}
          <div className="rounded-3xl bg-gray-100 p-10">
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={600}
              className="mx-auto h-auto w-full max-w-[500px] object-contain"
              priority
            />
          </div>

          {/* Información */}
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <div className="mt-6">
              <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-bold text-white">
                {product.badge}
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-black">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <span className="text-xl text-yellow-500">
                ★★★★★
              </span>

              <span className="text-gray-500">
                {product.rating} ({product.reviews} opiniones)
              </span>
            </div>

            <p className="mt-6 text-4xl font-black">
              {product.price
                ? `$${product.price.toLocaleString("es-AR")}`
                : "Próximamente"}
            </p>

            <p className="mt-6 leading-8 text-gray-600">
              {product.description}
            </p>

            <div className="mt-10">
              <h2 className="font-bold">
                Talles
              </h2>

              {product.sizes.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className="rounded-xl border px-5 py-3 transition hover:bg-black hover:text-white"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-gray-500">
                  Talles todavía no disponibles.
                </p>
              )}
            </div>

            <div className="mt-8">
              {product.stock > 0 ? (
                <p className="font-semibold text-green-600">
                  ✓ Stock disponible ({product.stock})
                </p>
              ) : (
                <p className="font-semibold text-red-500">
                  Sin stock
                </p>
              )}
            </div>

            <button
              type="button"
              className="mt-10 w-full rounded-2xl bg-black py-5 text-lg font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
              disabled={product.stock === 0}
            >
              {product.stock > 0
                ? "Agregar al carrito"
                : "Producto no disponible"}
            </button>

            <div className="mt-10 space-y-5 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <div className="flex items-start gap-3">
                <span className="text-xl">🚚</span>

                <div>
                  <p className="font-semibold">
                    Envíos a todo el país
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Trabajamos con Correo Argentino y Andreani.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">🔄</span>

                <div>
                  <p className="font-semibold">
                    Cambios por talle
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Consultá nuestras políticas de cambio.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl">⭐</span>

                <div>
                  <p className="font-semibold">
                    Calidad Premium
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Productos importados cuidadosamente seleccionados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}