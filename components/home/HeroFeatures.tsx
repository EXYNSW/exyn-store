import {
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

const features = [
  {
    title: "Envíos a todo el país",
    description: "Recibí tu compra estés donde estés.",
    icon: Truck,
  },
  {
    title: "Calidad premium",
    description: "Productos importados cuidadosamente seleccionados.",
    icon: Sparkles,
  },
  {
    title: "Compra segura",
    description: "Un proceso claro y protegido de principio a fin.",
    icon: ShieldCheck,
  },
];

export default function HeroFeatures() {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="rounded-2xl border border-gray-200 bg-white/80 p-5 backdrop-blur-sm"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
              <Icon size={20} />
            </div>

            <h3 className="mt-4 font-black">
              {feature.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {feature.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}