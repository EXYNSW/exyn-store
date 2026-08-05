import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

import QuickAddButton from "@/components/product/QuickAddButton";
import { formatPrice } from "@/lib/formatPrice";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  showQuickAdd?: boolean;
};

export default function ProductCard({
  product,
  showQuickAdd = true,
}: ProductCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Badge */}
      <div className="absolute left-5 top-5 z-10">
        <span className="rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
          {product.badge}
        </span>
      </div>

      {/* Favoritos */}
      <button
        type="button"
        aria-label={`Agregar ${product.name} a favoritos`}
        className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 shadow-sm transition hover:scale-110 hover:bg-black hover:text-white"
      >
        <Heart size={19} />
      </button>

      {/* Imagen */}
      <Link href={`/producto/${product.slug}`}>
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

        {/* Nombre */}
        <Link href={`/producto/${product.slug}`}>
          <h3 className="mt-2 text-2xl font-black transition group-hover:text-gray-600">
            {product.name}
          </h3>
        </Link>

        {(product.team || product.brand) && (
          <p className="mt-2 text-sm text-gray-500">
            {[product.team, product.brand].filter(Boolean).join(" · ")}
          </p>
        )}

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
              {formatPrice(product.price)}
            </p>
          </div>

          {/* Flecha */}
          <Link
            href={`/producto/${product.slug}`}
            aria-label={`Ver ${product.name}`}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:scale-110 hover:bg-gray-800"
          >
            <ArrowUpRight size={21} />
          </Link>
        </div>

        {/* Botón */}
        <Link
          href={`/producto/${product.slug}`}
          className="mt-6 flex w-full items-center justify-center rounded-xl border border-black py-3 font-bold transition hover:bg-black hover:text-white"
        >
          Ver producto
        </Link>

        {showQuickAdd && (
          <div className="mt-4">
            <QuickAddButton
              product={{
                id: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                stock: product.stock,
                sizes: product.sizes,
              }}
            />
          </div>
        )}
      </div>
    </article>
  );
}