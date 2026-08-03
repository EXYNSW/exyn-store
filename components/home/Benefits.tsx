import {
  ShieldCheck,
  Truck,
  MessageCircle,
  Award,
} from "lucide-react";

export default function Benefits() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
            ¿POR QUÉ ELEGIR EXYN?
          </p>

          <h2 className="mt-3 text-4xl font-black">
            Comprá con confianza
          </h2>

          <p className="mt-4 text-gray-600">
            Queremos que cada compra sea una experiencia simple, segura y con atención personalizada.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <Award size={42} className="mb-6" />
            <h3 className="text-xl font-bold">Calidad Premium</h3>
            <p className="mt-3 text-gray-600">
              Seleccionamos productos importados con excelente terminación y materiales de calidad.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <Truck size={42} className="mb-6" />
            <h3 className="text-xl font-bold">Envíos a todo el país</h3>
            <p className="mt-3 text-gray-600">
              Realizamos envíos a toda Argentina para que recibas tu pedido donde estés.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <ShieldCheck size={42} className="mb-6" />
            <h3 className="text-xl font-bold">Compra segura</h3>
            <p className="mt-3 text-gray-600">
              Queremos que tengas la tranquilidad de comprar con total confianza.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <MessageCircle size={42} className="mb-6" />
            <h3 className="text-xl font-bold">Atención personalizada</h3>
            <p className="mt-3 text-gray-600">
              Estamos para ayudarte antes, durante y después de tu compra por WhatsApp.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}