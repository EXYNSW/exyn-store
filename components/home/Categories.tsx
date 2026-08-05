import Link from "next/link";
import Image from "next/image";

import SectionTitle from "@/components/ui/SectionTitle";

const categories = [
  {
    name: "Camisetas",
    image: "/images/hero-argentina.jpeg",
  },
  {
    name: "Shorts",
    image: "/images/hero-argentina.jpeg",
  },
  {
    name: "Buzos",
    image: "/images/hero-argentina.jpeg",
  },
];

export default function Categories() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          eyebrow="EXPLORÁ"
          title="Comprá por categoría"
          description="Encontrá fácilmente lo que buscás."
          align="center"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/${category.name.toLowerCase()}`}
              className="group block overflow-hidden rounded-3xl"
            >
              <div className="relative h-[420px] overflow-hidden rounded-3xl">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="pointer-events-none object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/35 transition group-hover:bg-black/20" />

                <div className="pointer-events-none absolute bottom-8 left-8">
                  <h3 className="text-3xl font-black text-white">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-white/90">
                    Ver colección →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}