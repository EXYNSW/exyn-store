import AdminButton from "@/components/admin/AdminButton";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductsTable from "@/components/admin/products/ProductsTable";
import { products } from "@/components/data/products";

export default function AdminProductsPage() {
  return (
    <section>
      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <AdminHeader
          title="Productos"
          description="Administrá el catálogo, los precios, el stock y la visibilidad de cada producto."
        />

        <AdminButton href="/admin/productos/nuevo">
          Nuevo producto
        </AdminButton>
      </div>

      <ProductsTable products={products} />
    </section>
  );
}