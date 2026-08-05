import type { ReactNode } from "react";
import Link from "next/link";
import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Settings,
  Store,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Productos",
    href: "/admin/productos",
    icon: Boxes,
  },
  {
    name: "Pedidos",
    href: "/admin/pedidos",
    icon: ClipboardList,
  },
  {
    name: "Configuración",
    href: "/admin/configuracion",
    icon: Settings,
  },
];

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col border-r border-gray-200 bg-white lg:flex">
        <div className="border-b border-gray-200 px-7 py-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
            Panel de administración
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-[0.25em]">
            EXYN
          </h1>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-black hover:text-white"
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-gray-200 p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-black"
          >
            <Store size={20} />
            Ver tienda
          </Link>

          <button
            type="button"
            disabled
            className="mt-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-semibold text-gray-400"
          >
            <LogOut size={20} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-md">
          <div className="flex min-h-20 items-center justify-between px-6 lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                EXYN ADMIN
              </p>

              <p className="mt-1 font-semibold text-gray-700">
                Gestión de tienda
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-black px-4 py-2 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              <Store size={17} />
              Ver tienda
            </Link>
          </div>
        </header>

        <main className="px-6 py-10 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}