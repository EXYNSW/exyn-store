import { notFound } from "next/navigation";

import { products } from "@/components/data/products";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProductActions from "@/components/product/ProductActions";
import ProductGallery from "@/components/product/ProductGallery";
import { formatPrice } from "@/lib/formatPrice";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-16">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <ProductGallery
              images={product.images}
              name={product.name}
            />
          </div>

          <section>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            {(product.league || product.brand) && (
              <p className="mt-4 text-sm font-semibold text-gray-500">
                {[product.league, product.brand]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}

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
              {formatPrice(product.price)}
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