import Image from "next/image";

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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex justify-end p-4">
                <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                  {product.badge}
                </span>
              </div>

              <div className="flex justify-center px-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={260}
                  height={320}
                  className="transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">
                  {product.name}
                </h3>

                <p className="mt-2 text-gray-500 capitalize">
                  {product.category}
                </p>

                <div className="mt-4 text-yellow-500">
                  ★★★★★
                </div>

                <p className="mt-5 text-2xl font-black">
                  {product.price
                    ? `$${product.price.toLocaleString("es-AR")}`
                    : "---"}
                </p>

                <button className="mt-6 w-full rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-gray-800">
                  Agregar al carrito
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}