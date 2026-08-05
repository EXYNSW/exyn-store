"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { products } from "@/components/data/products";

type SearchDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SearchDialog({
  isOpen,
  onClose,
}: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalizedQuery) {
      return products.filter(
        (product) => product.price !== null && product.stock > 0
      );
    }

    return products.filter((product) => {
      const searchableText = [
        product.name,
        product.category,
        product.description,
        product.badge,
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar productos"
    >
      <button
        type="button"
        aria-label="Cerrar buscador"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      <section className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-gray-200 px-5 py-4">
          <Search className="flex-none text-gray-400" size={22} />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar camisetas, equipos o productos..."
            className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
              {normalizedQuery ? "Resultados" : "Productos disponibles"}
            </p>

            <span className="text-sm text-gray-500">
              {results.length}{" "}
              {results.length === 1 ? "resultado" : "resultados"}
            </span>
          </div>

          {results.length > 0 ? (
            <div className="space-y-3">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/producto/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 p-3 transition hover:border-black hover:bg-gray-50"
                >
                  <div className="relative h-20 w-16 flex-none overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                      {product.category}
                    </p>

                    <h3 className="mt-1 truncate text-lg font-black">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {product.stock > 0
                        ? `${product.stock} unidades disponibles`
                        : "Sin stock"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-black">
                      {product.price !== null
                        ? `$${product.price.toLocaleString("es-AR")}`
                        : "Próximamente"}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-gray-400 transition group-hover:text-black">
                      Ver producto →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-12 text-center">
              <Search className="mx-auto text-gray-300" size={34} />

              <h3 className="mt-4 text-xl font-black">
                No encontramos resultados
              </h3>

              <p className="mt-2 text-gray-500">
                Probá buscando otro nombre, equipo o categoría.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}