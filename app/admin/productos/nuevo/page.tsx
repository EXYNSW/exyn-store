import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/products/ProductForm";

export default function NewProductPage() {
  return (
    <section className="mx-auto max-w-5xl">
      <AdminHeader
        title="Nuevo producto"
        description="Completá la información para incorporar un nuevo producto al catálogo."
      />

      <ProductForm />
    </section>
  );
}