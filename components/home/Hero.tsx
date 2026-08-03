import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-white via-gray-50 to-gray-100">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 py-20 lg:flex-row">
        
        {/* Texto */}
        <div className="max-w-xl">
          <span className="rounded-full border border-black px-4 py-1 text-sm font-medium">
            EXYN Sportswear
          </span>

          <div className="mt-4 inline-block rounded-full bg-black px-4 py-2 text-sm font-semibold text-white">
            Nueva colección 2026
          </div>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-black">
            Los mejores productos deportivos
            <br />
            <span className="text-gray-500">
              a tu alcance.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Camisetas, shorts y buzos de calidad premium, importados y con envíos a todo el país.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="rounded-xl bg-black px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-800">
              Comprar ahora
            </button>

            <button className="rounded-xl border border-black px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:bg-black hover:text-white">
              Ver catálogo
            </button>
          </div>
        </div>

        {/* Imagen */}
        <div className="flex justify-center">
          <Image
            src="/images/hero-argentina.jpeg"
            alt="Camiseta Argentina"
            width={500}
            height={650}
            className="rounded-3xl object-contain drop-shadow-2xl transition duration-500 hover:scale-105"
            priority
          />
        </div>

      </div>
    </section>
  );
}