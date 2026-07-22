import Header from "@/components/layout/Header";

export default function Home() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-6">
        <section className="py-24">
          <h2 className="text-6xl font-black uppercase">
            Los mejores productos deportivos a tu alcance.
          </h2>

          <p className="mt-8 max-w-2xl text-lg text-gray-600">
            Camisetas importadas de Tailandia con calidad premium.
            Stock actualizado y envíos a todo el país.
          </p>

          <button className="mt-10 rounded-md bg-black px-8 py-4 text-white transition hover:bg-gray-800">
            Comprar ahora
          </button>
        </section>
      </main>
    </>
  );
}