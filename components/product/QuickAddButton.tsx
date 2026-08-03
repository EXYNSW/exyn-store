"use client";

import { useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";

import { useCart } from "@/components/cart/CartContext";

type Props = {
  product: {
    id: number;
    name: string;
    image: string;
    price: number | null;
    stock: number;
    sizes: string[];
  };
};

export default function QuickAddButton({ product }: Props) {
  const { addToCart } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const isAvailable =
    product.price !== null &&
    product.stock > 0 &&
    product.sizes.length > 0;

  function handleAddToCart() {
    if (!isAvailable || !selectedSize || product.price === null) {
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: selectedSize,
    });

    setAdded(true);

    window.setTimeout(() => {
      setAdded(false);
      setIsOpen(false);
      setSelectedSize(null);
    }, 1200);
  }

  if (!isAvailable) {
    return (
      <button
        type="button"
        disabled
        className="mt-4 flex w-full cursor-not-allowed items-center justify-center rounded-xl bg-gray-200 py-3 font-bold text-gray-500"
      >
        Producto no disponible
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 font-bold text-white transition hover:bg-gray-800"
      >
        <ShoppingBag size={19} />
        Agregar al carrito
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center px-5">
          <button
            type="button"
            aria-label="Cerrar selector de talle"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar"
              className="absolute right-5 top-5 rounded-full p-2 transition hover:bg-gray-100"
            >
              <X size={22} />
            </button>

            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <h3 className="mt-3 pr-10 text-2xl font-black">
              Elegí tu talle
            </h3>

            <p className="mt-2 text-gray-500">
              {product.name}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;

                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isSelected}
                    className={`min-w-16 rounded-xl border px-5 py-3 font-bold transition ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-gray-300 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!selectedSize || added}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-black py-4 font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {added ? (
                <>
                  <Check size={20} />
                  Agregado al carrito
                </>
              ) : (
                <>
                  <ShoppingBag size={20} />
                  Confirmar y agregar
                </>
              )}
            </button>

            {!selectedSize && (
              <p className="mt-3 text-center text-sm text-gray-500">
                Seleccioná un talle para continuar.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}