"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  PackageCheck,
  Truck,
  UserRound,
} from "lucide-react";

import { useCart } from "@/components/cart/CartContext";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

type CheckoutForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dni: string;
  address: string;
  addressNumber: string;
  apartment: string;
  postalCode: string;
  city: string;
  province: string;
  shippingMethod: "correo-argentino" | "andreani" | "";
};

const steps = [
  {
    number: 1,
    title: "Datos personales",
    icon: UserRound,
  },
  {
    number: 2,
    title: "Dirección",
    icon: MapPin,
  },
  {
    number: 3,
    title: "Envío",
    icon: Truck,
  },
  {
    number: 4,
    title: "Resumen",
    icon: CreditCard,
  },
];

export default function CheckoutPage() {
  const { items, totalItems, totalPrice } = useCart();

  const [currentStep, setCurrentStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  const [form, setForm] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dni: "",
    address: "",
    addressNumber: "",
    apartment: "",
    postalCode: "",
    city: "",
    province: "",
    shippingMethod: "",
  });

  function updateField(
    field: keyof CheckoutForm,
    value: CheckoutForm[keyof CheckoutForm]
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  function nextStep() {
    setCurrentStep((step) => Math.min(step + 1, 4));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function previousStep() {
    setCurrentStep((step) => Math.max(step - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const personalDataComplete =
    form.firstName.trim() !== "" &&
    form.lastName.trim() !== "" &&
    form.email.trim() !== "" &&
    form.phone.trim() !== "";

  const addressComplete =
    form.address.trim() !== "" &&
    form.addressNumber.trim() !== "" &&
    form.postalCode.trim() !== "" &&
    form.city.trim() !== "" &&
    form.province.trim() !== "";

  const shippingComplete = form.shippingMethod !== "";

  if (items.length === 0) {
    return (
      <>
        <Header />

        <main className="flex min-h-[65vh] flex-1 items-center justify-center px-6 py-20">
          <div className="max-w-lg text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
              <PackageCheck size={34} />
            </div>

            <h1 className="mt-6 text-4xl font-black">
              Tu carrito está vacío
            </h1>

            <p className="mt-4 leading-7 text-gray-500">
              Agregá al menos un producto antes de comenzar el proceso de
              compra.
            </p>

            <Link
              href="/camisetas"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800"
            >
              Ver productos
              <ArrowRight size={19} />
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  if (completed) {
    return (
      <>
        <Header />

        <main className="flex min-h-[65vh] flex-1 items-center justify-center px-6 py-20">
          <div className="max-w-xl rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-black text-white">
              <Check size={38} />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <h1 className="mt-3 text-4xl font-black">
              Datos confirmados
            </h1>

            <p className="mt-5 leading-7 text-gray-600">
              El checkout ya guardó correctamente los datos del pedido. Más
              adelante conectaremos este último paso con Mercado Pago y el
              sistema de envíos.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800"
            >
              Volver al inicio
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="flex-1 bg-gray-50">
        <section className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-6 py-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black"
            >
              <ArrowLeft size={17} />
              Volver a la tienda
            </Link>

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-gray-500">
              EXYN SPORTSWEAR
            </p>

            <h1 className="mt-3 text-4xl font-black sm:text-5xl">
              Finalizar compra
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-gray-500">
              Completá tus datos para preparar el pedido y calcular las
              opciones de envío.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <div
                  key={step.number}
                  className={`rounded-2xl border p-5 transition ${
                    isActive
                      ? "border-black bg-black text-white"
                      : isCompleted
                      ? "border-black bg-white"
                      : "border-gray-200 bg-white text-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        isActive
                          ? "bg-white text-black"
                          : isCompleted
                          ? "bg-black text-white"
                          : "bg-gray-100"
                      }`}
                    >
                      {isCompleted ? <Check size={19} /> : <Icon size={19} />}
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide">
                        Paso {step.number}
                      </p>

                      <p className="mt-1 font-bold">
                        {step.title}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_420px]">
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
              {currentStep === 1 && (
                <div>
                  <h2 className="text-3xl font-black">
                    Datos personales
                  </h2>

                  <p className="mt-3 text-gray-500">
                    Usaremos estos datos para identificar tu compra y
                    comunicarnos con vos.
                  </p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <Field
                      label="Nombre"
                      value={form.firstName}
                      onChange={(value) => updateField("firstName", value)}
                      placeholder="Tu nombre"
                    />

                    <Field
                      label="Apellido"
                      value={form.lastName}
                      onChange={(value) => updateField("lastName", value)}
                      placeholder="Tu apellido"
                    />

                    <Field
                      label="Correo electrónico"
                      type="email"
                      value={form.email}
                      onChange={(value) => updateField("email", value)}
                      placeholder="nombre@correo.com"
                    />

                    <Field
                      label="Teléfono"
                      type="tel"
                      value={form.phone}
                      onChange={(value) => updateField("phone", value)}
                      placeholder="11 1234 5678"
                    />

                    <Field
                      label="DNI"
                      value={form.dni}
                      onChange={(value) => updateField("dni", value)}
                      placeholder="Opcional por ahora"
                    />
                  </div>

                  <div className="mt-10 flex justify-end">
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!personalDataComplete}
                      className="inline-flex items-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                    >
                      Continuar
                      <ArrowRight size={19} />
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <h2 className="text-3xl font-black">
                    Dirección de entrega
                  </h2>

                  <p className="mt-3 text-gray-500">
                    Ingresá el domicilio donde querés recibir tu pedido.
                  </p>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field
                        label="Calle"
                        value={form.address}
                        onChange={(value) => updateField("address", value)}
                        placeholder="Nombre de la calle"
                      />
                    </div>

                    <Field
                      label="Número"
                      value={form.addressNumber}
                      onChange={(value) =>
                        updateField("addressNumber", value)
                      }
                      placeholder="1234"
                    />

                    <Field
                      label="Piso o departamento"
                      value={form.apartment}
                      onChange={(value) => updateField("apartment", value)}
                      placeholder="Opcional"
                    />

                    <Field
                      label="Código postal"
                      value={form.postalCode}
                      onChange={(value) =>
                        updateField("postalCode", value)
                      }
                      placeholder="Ejemplo: 5000"
                    />

                    <Field
                      label="Ciudad"
                      value={form.city}
                      onChange={(value) => updateField("city", value)}
                      placeholder="Tu ciudad"
                    />

                    <div className="sm:col-span-2">
                      <label className="block">
                        <span className="text-sm font-bold">
                          Provincia
                        </span>

                        <select
                          value={form.province}
                          onChange={(event) =>
                            updateField("province", event.target.value)
                          }
                          className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-4 outline-none transition focus:border-black"
                        >
                          <option value="">
                            Seleccioná una provincia
                          </option>
                          <option value="Buenos Aires">Buenos Aires</option>
                          <option value="CABA">Ciudad de Buenos Aires</option>
                          <option value="Catamarca">Catamarca</option>
                          <option value="Chaco">Chaco</option>
                          <option value="Chubut">Chubut</option>
                          <option value="Córdoba">Córdoba</option>
                          <option value="Corrientes">Corrientes</option>
                          <option value="Entre Ríos">Entre Ríos</option>
                          <option value="Formosa">Formosa</option>
                          <option value="Jujuy">Jujuy</option>
                          <option value="La Pampa">La Pampa</option>
                          <option value="La Rioja">La Rioja</option>
                          <option value="Mendoza">Mendoza</option>
                          <option value="Misiones">Misiones</option>
                          <option value="Neuquén">Neuquén</option>
                          <option value="Río Negro">Río Negro</option>
                          <option value="Salta">Salta</option>
                          <option value="San Juan">San Juan</option>
                          <option value="San Luis">San Luis</option>
                          <option value="Santa Cruz">Santa Cruz</option>
                          <option value="Santa Fe">Santa Fe</option>
                          <option value="Santiago del Estero">
                            Santiago del Estero
                          </option>
                          <option value="Tierra del Fuego">
                            Tierra del Fuego
                          </option>
                          <option value="Tucumán">Tucumán</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <NavigationButtons
                    onBack={previousStep}
                    onNext={nextStep}
                    nextDisabled={!addressComplete}
                  />
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <h2 className="text-3xl font-black">
                    Método de envío
                  </h2>

                  <p className="mt-3 text-gray-500">
                    Por ahora mostraremos las opciones disponibles. Los costos
                    reales se conectarán mediante las APIs logísticas.
                  </p>

                  <div className="mt-8 space-y-4">
                    <ShippingOption
                      title="Correo Argentino"
                      description="Entrega a domicilio o sucursal."
                      note="Costo y plazo a calcular"
                      selected={
                        form.shippingMethod === "correo-argentino"
                      }
                      onClick={() =>
                        updateField(
                          "shippingMethod",
                          "correo-argentino"
                        )
                      }
                    />

                    <ShippingOption
                      title="Andreani"
                      description="Entrega a domicilio o sucursal."
                      note="Costo y plazo a calcular"
                      selected={form.shippingMethod === "andreani"}
                      onClick={() =>
                        updateField("shippingMethod", "andreani")
                      }
                    />
                  </div>

                  <NavigationButtons
                    onBack={previousStep}
                    onNext={nextStep}
                    nextDisabled={!shippingComplete}
                  />
                </div>
              )}

              {currentStep === 4 && (
                <div>
                  <h2 className="text-3xl font-black">
                    Revisá tu pedido
                  </h2>

                  <p className="mt-3 text-gray-500">
                    Verificá que todos los datos sean correctos antes de
                    continuar.
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <SummaryCard
                      title="Cliente"
                      lines={[
                        `${form.firstName} ${form.lastName}`,
                        form.email,
                        form.phone,
                      ]}
                    />

                    <SummaryCard
                      title="Entrega"
                      lines={[
                        `${form.address} ${form.addressNumber}${
                          form.apartment
                            ? `, ${form.apartment}`
                            : ""
                        }`,
                        `${form.city}, ${form.province}`,
                        `CP ${form.postalCode}`,
                      ]}
                    />

                    <SummaryCard
                      title="Envío seleccionado"
                      lines={[
                        form.shippingMethod === "andreani"
                          ? "Andreani"
                          : "Correo Argentino",
                        "Costo pendiente de cálculo",
                      ]}
                    />

                    <SummaryCard
                      title="Pago"
                      lines={[
                        "Mercado Pago",
                        "Integración pendiente",
                      ]}
                    />
                  </div>

                  <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">
                    <button
                      type="button"
                      onClick={previousStep}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-black px-7 py-4 font-bold transition hover:bg-black hover:text-white"
                    >
                      <ArrowLeft size={19} />
                      Volver
                    </button>

                    <button
                      type="button"
                      onClick={() => setCompleted(true)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800"
                    >
                      Confirmar datos
                      <Check size={19} />
                    </button>
                  </div>
                </div>
              )}
            </section>

            <aside className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black">
                  Tu pedido
                </h2>

                <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">
                  {totalItems} {totalItems === 1 ? "producto" : "productos"}
                </span>
              </div>

              <div className="mt-6 max-h-[420px] space-y-5 overflow-y-auto pr-1">
                {items.map((item) => (
                  <article
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 border-b border-gray-200 pb-5"
                  >
                    <div className="relative h-24 w-20 flex-none overflow-hidden rounded-xl bg-gray-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Talle {item.size} · Cantidad {item.quantity}
                      </p>

                      <p className="mt-3 font-black">
                        $
                        {(item.price * item.quantity).toLocaleString(
                          "es-AR"
                        )}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-gray-200 pt-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>

                  <span className="font-semibold text-black">
                    ${totalPrice.toLocaleString("es-AR")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>Pendiente</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-4 text-xl font-black">
                  <span>Total</span>
                  <span>${totalPrice.toLocaleString("es-AR")}</span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-gray-100 p-4 text-sm leading-6 text-gray-600">
                No se realizará ningún cobro en esta versión. El pago se
                conectará más adelante con Mercado Pago.
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

type FieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  type?: "text" | "email" | "tel";
  onChange: (value: string) => void;
};

function Field({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
}: FieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-bold">
        {label}
      </span>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-4 outline-none transition focus:border-black"
      />
    </label>
  );
}

type NavigationButtonsProps = {
  onBack: () => void;
  onNext: () => void;
  nextDisabled: boolean;
};

function NavigationButtons({
  onBack,
  onNext,
  nextDisabled,
}: NavigationButtonsProps) {
  return (
    <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-black px-7 py-4 font-bold transition hover:bg-black hover:text-white"
      >
        <ArrowLeft size={19} />
        Volver
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Continuar
        <ArrowRight size={19} />
      </button>
    </div>
  );
}

type ShippingOptionProps = {
  title: string;
  description: string;
  note: string;
  selected: boolean;
  onClick: () => void;
};

function ShippingOption({
  title,
  description,
  note,
  selected,
  onClick,
}: ShippingOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-5 rounded-2xl border p-6 text-left transition ${
        selected
          ? "border-black bg-black text-white"
          : "border-gray-200 bg-white hover:border-black"
      }`}
    >
      <div>
        <p className="text-lg font-black">
          {title}
        </p>

        <p
          className={`mt-2 text-sm ${
            selected ? "text-gray-300" : "text-gray-500"
          }`}
        >
          {description}
        </p>

        <p
          className={`mt-2 text-sm font-semibold ${
            selected ? "text-white" : "text-black"
          }`}
        >
          {note}
        </p>
      </div>

      <div
        className={`flex h-6 w-6 flex-none items-center justify-center rounded-full border ${
          selected
            ? "border-white bg-white text-black"
            : "border-gray-400"
        }`}
      >
        {selected && <Check size={15} />}
      </div>
    </button>
  );
}

type SummaryCardProps = {
  title: string;
  lines: string[];
};

function SummaryCard({
  title,
  lines,
}: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 p-5">
      <h3 className="font-black">
        {title}
      </h3>

      <div className="mt-3 space-y-1 text-sm text-gray-500">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  );
}