import Image from "next/image";

import HeroFeatures from "@/components/home/HeroFeatures";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <span className="inline-flex rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-bold uppercase tracking-[0.2em] text-gray-600 shadow-sm">
            Nueva colección 2026
          </span>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.35em] text-gray-500">
            EXYN SPORTSWEAR
          </p>

          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Rendimiento.
            <br />
            Estilo.
            <br />
            <span className="text-gray-400">
              Calidad premium.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-600">
            Indumentaria deportiva importada, seleccionada para quienes buscan
            calidad, diseño y confianza en cada compra.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              href="/camisetas"
              className="px-8 py-4 shadow-lg hover:scale-105"
            >
              Comprar ahora
            </Button>

            <Button
              href="/camisetas"
              variant="secondary"
              className="px-8 py-4 hover:scale-105"
            >
              Ver colección
            </Button>
          </div>

          <HeroFeatures />
        </div>

        <div className="relative">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-white blur-3xl" />

          <div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-gray-300/40 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 p-5 shadow-2xl backdrop-blur-sm sm:p-8">
            <div className="absolute left-7 top-7 z-10 rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Destacado
            </div>

            <Image
              src="/images/hero-argentina.jpeg"
              alt="Camiseta Argentina 2026"
              width={720}
              height={840}
              className="h-auto w-full rounded-[2rem] object-contain transition duration-700 hover:scale-[1.03]"
              priority
            />

            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/70 bg-white/85 p-5 shadow-lg backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                Producto destacado
              </p>

              <div className="mt-2 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-black">
                    Argentina 2026
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Importación premium
                  </p>
                </div>

                <p className="text-2xl font-black">
                  $39.999
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}