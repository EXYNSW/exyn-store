"use client";

import { useState } from "react";

import { useCart } from "@/components/cart/CartContext";

type Props = {
  id: number;
  name: string;
  image: string;
  price: number | null;
  stock: number;
  size: string | null;
};

export default function AddToCartButton({
  id,
  name,
  image,
  price,
  stock,
  size,
}: Props) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);

  function handleClick() {
    if (!price || stock === 0 || !size) {
      return;
    }

    addToCart({
      id,
      name,
      image,
      price,
      size,
    });

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!price || stock === 0 || !size}
      className="mt-10 w-full rounded-2xl bg-black py-5 text-lg font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {added
        ? "✓ Agregado al carrito"
        : stock > 0
        ? "Agregar al carrito"
        : "Producto no disponible"}
    </button>
  );
}