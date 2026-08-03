import Image from "next/image";
import { notFound } from "next/navigation";

import { products } from "@/components/data/products";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProductActions from "@/components/product/ProductActions";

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

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-16">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Imagen */}
          <div className="sticky top-28 rounded-3xl bg-gray-100 p-6 sm:p-10">
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={720}
              className="mx-auto h-auto w-full max-w-[560px] object-contain"
              priority
            />
          </div>

          {/* Información */}
          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <div className="mt-6">
              <span
                className={`inline-flex rounded-full px-4 py-2 text-sm font-bold ${
                  product.stock > 0
                    ? "bg-black text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {product.badge}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-black sm:text-5xl">
              {product.name}
            </h1>

            {product.rating > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xl text-yellow-500">
                  ★★★★★
                </span>

                <span className="text-gray-500">
                  {product.rating} ({product.reviews} opiniones)
                </span>
              </div>
            )}

            <p className="mt-7 text-4xl font-black">
              {product.price !== null
                ? `$${product.price.toLocaleString("es-AR")}`
                : "Próximamente"}
            </p>

            <p className="mt-6 max-w-xl leading-8 text-gray-600">
              {product.description}
            </p>

            <div className="mt-8">
              {product.stock > 0 ? (
                <p className="font-semibold text-green-600">
                  ✓ Stock disponible: {product.stock} unidades
                </p>
              ) : (
                <p className="font-semibold text-red-500">
                  Producto sin stock
                </p>
              )}
            </div>

            <ProductActions
              product={{
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                stock: product.stock,
                sizes: product.sizes,
              }}
            />

            <div className="mt-10 space-y-5 rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <div className="flex items-start gap-4">
                <span className="text-xl">🚚</span>

                <div>
                  <p className="font-semibold">
                    Envíos a todo el país
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Próximamente podrás elegir entre Correo Argentino y
                    Andreani.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-xl">🔄</span>

                <div>
                  <p className="font-semibold">
                    Cambios por talle
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Conservá el producto sin uso y con sus etiquetas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-xl">⭐</span>

                <div>
                  <p className="font-semibold">
                    Calidad premium
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Productos importados cuidadosamente seleccionados.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}