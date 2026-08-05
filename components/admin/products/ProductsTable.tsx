"use client";

import { useMemo, useState } from "react";
import { PackageSearch } from "lucide-react";

import AdminToolbar from "@/components/admin/AdminToolbar";
import ProductRow from "@/components/admin/products/ProductRow";
import type { Product } from "@/types/product";

type ProductsTableProps = {
  products: Product[];
};

export default function ProductsTable({
  products,
}: ProductsTableProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const searchableContent = [
        product.name,
        product.team,
        product.brand,
        product.version,
        product.season,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedSearch === "" ||
        searchableContent.includes(normalizedSearch);

      const matchesCategory =
        category === "" || product.category === category;

      const matchesStatus =
        status === "" ||
        (status === "active" && product.isActive) ||
        (status === "inactive" && !product.isActive);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [products, search, category, status]);

  return (
    <div className="space-y-6">
      <AdminToolbar
        search={search}
        category={category}
        status={status}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onStatusChange={setStatus}
      />

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-black">
              Catálogo
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "producto encontrado"
                : "productos encontrados"}
            </p>
          </div>

          {(search || category || status) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("");
                setStatus("");
              }}
              className="text-sm font-bold text-gray-500 transition hover:text-black"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-left text-xs font-bold uppercase tracking-[0.15em] text-gray-400">
                  <th className="px-4 py-4">
                    Producto
                  </th>

                  <th className="px-4 py-4">
                    Categoría
                  </th>

                  <th className="px-4 py-4">
                    Precio
                  </th>

                  <th className="px-4 py-4">
                    Stock
                  </th>

                  <th className="px-4 py-4">
                    Estado
                  </th>

                  <th className="px-4 py-4">
                    Destacado
                  </th>

                  <th className="px-4 py-4 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                  />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <PackageSearch
                size={28}
                className="text-gray-400"
              />
            </div>

            <h2 className="mt-5 text-2xl font-black">
              No encontramos productos
            </h2>

            <p className="mx-auto mt-3 max-w-md leading-7 text-gray-500">
              Probá cambiando la búsqueda o limpiando los filtros
              seleccionados.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("");
                setStatus("");
              }}
              className="mt-6 rounded-xl bg-black px-6 py-3 font-bold text-white transition hover:bg-gray-800"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}