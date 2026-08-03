export default function Footer() {
  return (
    <footer className="border-t bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">

        <div>
          <h2 className="text-3xl font-black tracking-[0.3em]">
            EXYN
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-400">
            Los mejores productos deportivos a tu alcance.
          </p>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">
            Categorías
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Camisetas</li>
            <li>Shorts</li>
            <li>Buzos</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">
            Información
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Nosotros</li>
            <li>Contacto</li>
            <li>Mayoristas (Próximamente)</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-bold">
            Seguinos
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Instagram</li>
            <li>WhatsApp</li>
            <li>Email</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © 2026 EXYN Sportswear. Todos los derechos reservados.
      </div>
    </footer>
  );
}