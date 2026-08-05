"use client";

import Link from "next/link";
import {
  Heart,
  Search,
  ShoppingCart,
} from "lucide-react";
import { useState } from "react";

import { useCart } from "@/components/cart/CartContext";
import SearchDialog from "@/components/search/SearchDialog";

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            aria-label="Ir al inicio de EXYN"
            className="text-3xl font-black tracking-[0.35em] transition hover:opacity-70"
          >
            EXYN
          </Link>

          <nav className="hidden items-center gap-10 text-sm font-semibold uppercase tracking-wide md:flex">
            <Link href="/" className="transition hover:text-gray-500">
              Inicio
            </Link>

            <Link
              href="/camisetas"
              className="transition hover:text-gray-500"
            >
              Camisetas
            </Link>

            <Link
              href="/shorts"
              className="transition hover:text-gray-500"
            >
              Shorts
            </Link>

            <Link
              href="/buzos"
              className="transition hover:text-gray-500"
            >
              Buzos
            </Link>

            <Link
              href="/contacto"
              className="transition hover:text-gray-500"
            >
              Contacto
            </Link>
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Buscar productos"
              className="transition hover:scale-110"
            >
              <Search size={22} />
            </button>

            <button
              type="button"
              aria-label="Favoritos"
              className="transition hover:scale-110"
            >
              <Heart size={22} />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir carrito con ${totalItems} productos`}
              className="relative transition hover:scale-110"
            >
              <ShoppingCart size={22} />

              {totalItems > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <SearchDialog
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}