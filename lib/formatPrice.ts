export function formatPrice(price: number | null) {
  if (price === null) {
    return "Próximamente";
  }

  return `$${price.toLocaleString("es-AR")}`;
}