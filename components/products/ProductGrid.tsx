import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number | null;
  image: string;
  badge: string;
  stock: number;
};

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {products.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="flex justify-end p-4">
                  <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                </div>

                <Link href={`/producto/${product.slug}`}>
                  <div className="flex justify-center px-6">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={260}
                      height={320}
                      className="transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">
                    {product.category}
                  </p>

                  <Link href={`/producto/${product.slug}`}>
                    <h3 className="mt-2 text-2xl font-bold transition hover:text-gray-500">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-4 text-yellow-500">
                    ★★★★★
                  </div>

                  <p className="mt-5 text-2xl font-black">
                    {product.price !== null
                      ? `$${product.price.toLocaleString("es-AR")}`
                      : "Próximamente"}
                  </p>

                  <Link
                    href={`/producto/${product.slug}`}
                    className="mt-6 flex w-full items-center justify-center rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
                  >
                    Ver producto
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 px-6 py-16 text-center">
            <h2 className="text-2xl font-bold">
              Todavía no hay productos
            </h2>

            <p className="mt-3 text-gray-500">
              Próximamente vas a encontrar nuevos ingresos en esta categoría.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}