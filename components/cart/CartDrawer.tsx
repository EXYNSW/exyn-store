"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";

import { useCart } from "@/components/cart/CartContext";

export default function CartDrawer() {
  const router = useRouter();

  const {
    items,
    isCartOpen,
    totalItems,
    totalPrice,
    closeCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  function goToCheckout() {
    closeCart();
    router.push("/checkout");
  }

  return (
    <div
      className={`fixed inset-0 z-[70] transition ${
        isCartOpen
          ? "pointer-events-auto visible"
          : "pointer-events-none invisible"
      }`}
      aria-hidden={!isCartOpen}
    >
      <button
        type="button"
        aria-label="Cerrar carrito"
        onClick={closeCart}
        className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <div className="mt-1 flex items-center gap-3">
              <h2 className="text-2xl font-black">
                Tu carrito
              </h2>

              {totalItems > 0 && (
                <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
                  {totalItems}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
              <ShoppingBag size={34} />
            </div>

            <p className="mt-6 text-2xl font-black">
              Tu carrito está vacío
            </p>

            <p className="mt-3 max-w-xs leading-7 text-gray-500">
              Explorá nuestros productos y elegí el modelo que más te guste.
            </p>

            <button
              type="button"
              onClick={closeCart}
              className="mt-8 rounded-xl bg-black px-7 py-3 font-semibold text-white transition hover:bg-gray-800"
            >
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              {items.map((item) => (
                <article
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 border-b border-gray-200 pb-6"
                >
                  <div className="relative h-28 w-24 flex-none overflow-hidden rounded-2xl bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Talle: {item.size}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.id, item.size)
                        }
                        aria-label={`Eliminar ${item.name}`}
                        className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-black"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <p className="mt-3 text-lg font-black">
                      ${item.price.toLocaleString("es-AR")}
                    </p>

                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(item.id, item.size)
                        }
                        className="rounded-lg border border-gray-300 p-2 transition hover:border-black hover:bg-gray-100"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-6 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          increaseQuantity(item.id, item.size)
                        }
                        className="rounded-lg border border-gray-300 p-2 transition hover:border-black hover:bg-gray-100"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t bg-white px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-600">
                  Subtotal
                </span>

                <span className="text-2xl font-black">
                  ${totalPrice.toLocaleString("es-AR")}
                </span>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                El costo de envío se calculará al finalizar la compra.
              </p>

              <button
                type="button"
                onClick={goToCheckout}
                className="mt-6 w-full rounded-2xl bg-black py-4 font-bold text-white transition hover:bg-gray-800"
              >
                Finalizar compra
              </button>

              <button
                type="button"
                onClick={clearCart}
                className="mt-3 w-full py-3 text-sm font-semibold text-gray-500 transition hover:text-black"
              >
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}