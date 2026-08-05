import { notFound } from "next/navigation";

import AdminHeader from "@/components/admin/AdminHeader";
import ProductForm from "@/components/admin/products/ProductForm";
import { products } from "@/components/data/products";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EditProductPage({
  params,
}: Props) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-5xl">
      <AdminHeader
        title="Editar producto"
        description="Modificá la información del producto."
      />

      <ProductForm
        submitLabel="Guardar cambios"
        initialValues={{
          name: product.name,
          slug: product.slug,
          category: product.category,
          team: product.team,
          league: product.league,
          brand: product.brand,
          version: product.version,
          season: product.season,
          price: product.price?.toString() ?? "",
          stock: product.stock.toString(),
          badge: product.badge,
          description: product.description,
          technology: product.specs.technology,
          shield: product.specs.shield,
          fifaPatch: product.specs.fifaPatch,
          fit: product.specs.fit,
          material: product.specs.material,
          featured: product.featured,
          isNew: product.isNew,
          bestSeller: product.bestSeller,
          isActive: product.isActive,
          sizes: product.sizes,
        }}
      />
    </section>
  );
}