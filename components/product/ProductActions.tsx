"use client";

import { useState } from "react";

import AddToCartButton from "@/components/product/AddToCartButton";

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

export default function ProductActions({ product }: Props) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const isAvailable =
    product.stock > 0 &&
    product.price !== null &&
    product.sizes.length > 0;

  return (
    <>
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-bold">Elegí tu talle</h2>

          {selectedSize && (
            <p className="text-sm font-semibold text-gray-500">
              Seleccionado: {selectedSize}
            </p>
          )}
        </div>

        {product.sizes.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-3">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;

              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  className={`min-w-14 rounded-xl border px-5 py-3 font-semibold transition ${
                    isSelected
                      ? "border-black bg-black text-white"
                      : "border-gray-300 bg-white text-black hover:border-black"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 text-gray-500">
            Talles todavía no disponibles.
          </p>
        )}
      </div>

      {isAvailable && !selectedSize && (
        <p className="mt-5 text-sm font-medium text-gray-500">
          Seleccioná un talle para agregar el producto al carrito.
        </p>
      )}

      <AddToCartButton
        id={product.id}
        name={product.name}
        image={product.image}
        price={product.price}
        stock={product.stock}
        size={selectedSize}
      />
    </>
  );
}