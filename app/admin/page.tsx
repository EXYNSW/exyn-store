import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  ClipboardList,
  PackagePlus,
  Settings,
  ShoppingBag,
} from "lucide-react";

const cards = [
  {
    title: "Productos",
    description:
      "Creá, editá y administrá los productos disponibles en la tienda.",
    href: "/admin/productos",
    icon: Boxes,
  },
  {
    title: "Pedidos",
    description:
      "Consultá las compras realizadas y actualizá el estado de cada pedido.",
    href: "/admin/pedidos",
    icon: ClipboardList,
  },
  {
    title: "Nuevo producto",
    description:
      "Cargá un nuevo ingreso con precio, stock, talles, imágenes y detalles.",
    href: "/admin/productos/nuevo",
    icon: PackagePlus,
  },
  {
    title: "Configuración",
    description:
      "Administrá los datos generales y preferencias de EXYN Sportswear.",
    href: "/admin/configuracion",
    icon: Settings,
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
              Panel de administración
            </p>

            <h1 className="mt-1 text-2xl font-black tracking-[0.2em]">
              EXYN
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-black px-5 py-3 text-sm font-bold transition hover:bg-black hover:text-white"
          >
            Ver tienda
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-[2rem] bg-black px-7 py-10 text-white sm:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
            EXYN ADMIN
          </p>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="max-w-3xl text-4xl font-black sm:text-5xl">
                Administrá tu tienda desde un solo lugar.
              </h2>

              <p className="mt-5 max-w-2xl leading-7 text-gray-300">
                Gestioná productos, stock, pedidos y configuraciones sin
                modificar el código de la página.
              </p>
            </div>

            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-black">
              <ShoppingBag size={34} />
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-3xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-black hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    className="text-gray-400 transition group-hover:text-black"
                    size={22}
                  />
                </div>

                <h2 className="mt-7 text-2xl font-black">
                  {card.title}
                </h2>

                <p className="mt-3 max-w-md leading-7 text-gray-500">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-dashed border-gray-300 bg-white p-7">
          <p className="font-bold">
            Estado actual
          </p>

          <p className="mt-2 leading-7 text-gray-500">
            Esta primera versión es únicamente visual. En las próximas etapas
            agregaremos el inicio de sesión seguro, la base de datos y las
            herramientas para crear y editar productos.
          </p>
        </div>
      </section>
    </main>
  );
}