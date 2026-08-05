import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  Pencil,
  Power,
  Trash2,
} from "lucide-react";

import { formatPrice } from "@/lib/formatPrice";
import type { Product } from "@/types/product";

type ProductRowProps = {
  product: Product;
};

export default function ProductRow({
  product,
}: ProductRowProps) {
  return (
    <tr className="border-b border-gray-100 transition hover:bg-gray-50">
      <td className="px-4 py-5">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-14 flex-none overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="56px"
              className="object-contain p-1"
            />
          </div>

          <div className="min-w-0">
            <p className="max-w-[280px] truncate font-black">
              {product.name}
            </p>

            <p className="mt-1 max-w-[280px] truncate text-sm text-gray-500">
              {[product.team, product.brand, product.version]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-5">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-semibold capitalize text-gray-700">
          {product.category}
        </span>
      </td>

      <td className="px-4 py-5 font-bold">
        {formatPrice(product.price)}
      </td>

      <td className="px-4 py-5">
        <span
          className={`font-bold ${
            product.stock > 5
              ? "text-green-600"
              : product.stock > 0
                ? "text-orange-500"
                : "text-red-500"
          }`}
        >
          {product.stock}
        </span>
      </td>

      <td className="px-4 py-5">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
            product.isActive
              ? "bg-green-100 text-green-700"
              : "bg-gray-200 text-gray-600"
          }`}
        >
          {product.isActive ? "Activo" : "Inactivo"}
        </span>
      </td>

      <td className="px-4 py-5">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
            product.featured
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {product.featured ? "Sí" : "No"}
        </span>
      </td>

      <td className="px-4 py-5">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/producto/${product.slug}`}
            aria-label={`Ver ${product.name} en la tienda`}
            className="rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:border-black hover:text-black"
          >
            <Eye size={18} />
          </Link>

          <Link
            href={`/admin/productos/${product.slug}`}
            aria-label={`Editar ${product.name}`}
            className="rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:border-black hover:text-black"
          >
            <Pencil size={18} />
          </Link>

          <button
            type="button"
            aria-label={`Cambiar estado de ${product.name}`}
            title="Activar o desactivar"
            className="rounded-xl border border-gray-200 p-2.5 text-gray-600 transition hover:border-black hover:text-black"
          >
            <Power size={18} />
          </button>

          <button
            type="button"
            aria-label={`Eliminar ${product.name}`}
            title="Eliminar producto"
            className="rounded-xl border border-gray-200 p-2.5 text-gray-400 transition hover:border-red-500 hover:text-red-500"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}