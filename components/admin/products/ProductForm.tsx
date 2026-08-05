"use client";

import { useMemo, useState } from "react";
import { ImagePlus, Save } from "lucide-react";

import type { ProductCategory } from "@/types/product";

type ProductFormValues = {
  name: string;
  slug: string;
  category: ProductCategory;
  team: string;
  league: string;
  brand: string;
  version: string;
  season: string;
  price: string;
  stock: string;
  badge: string;
  description: string;
  technology: string;
  shield: string;
  fifaPatch: boolean;
  fit: string;
  material: string;
  featured: boolean;
  isNew: boolean;
  bestSeller: boolean;
  isActive: boolean;
  sizes: string[];
};

type ProductFormProps = {
  initialValues?: Partial<ProductFormValues>;
  submitLabel?: string;
};

const availableSizes = ["S", "M", "L", "XL", "XXL"];

const defaultValues: ProductFormValues = {
  name: "",
  slug: "",
  category: "camisetas",
  team: "",
  league: "",
  brand: "",
  version: "Jugador",
  season: "",
  price: "",
  stock: "",
  badge: "Nuevo",
  description: "",
  technology: "",
  shield: "Termosellado",
  fifaPatch: false,
  fit: "Slim Fit",
  material: "Poliéster premium",
  featured: false,
  isNew: true,
  bestSeller: false,
  isActive: true,
  sizes: [...availableSizes],
};

function createSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ProductForm({
  initialValues,
  submitLabel = "Guardar producto",
}: ProductFormProps) {
  const [form, setForm] = useState<ProductFormValues>({
    ...defaultValues,
    ...initialValues,
    sizes: initialValues?.sizes ?? defaultValues.sizes,
  });

  const [submitted, setSubmitted] = useState(false);

  const previewSlug = useMemo(
    () => form.slug || createSlug(form.name),
    [form.name, form.slug]
  );

  function updateField<K extends keyof ProductFormValues>(
    field: K,
    value: ProductFormValues[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleNameChange(value: string) {
    setForm((current) => ({
      ...current,
      name: value,
      slug:
        current.slug === "" || current.slug === createSlug(current.name)
          ? createSlug(value)
          : current.slug,
    }));
  }

  function toggleSize(size: string) {
    setForm((current) => {
      const exists = current.sizes.includes(size);

      return {
        ...current,
        sizes: exists
          ? current.sizes.filter((item) => item !== size)
          : [...current.sizes, size],
      };
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    window.setTimeout(() => {
      setSubmitted(false);
    }, 1800);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <h2 className="text-2xl font-black">
            Información general
          </h2>

          <p className="mt-2 text-gray-500">
            Completá los datos principales del producto.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field
              label="Nombre del producto"
              value={form.name}
              onChange={handleNameChange}
              placeholder="Ejemplo: Argentina Home 2024 - Sin dorsal"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Slug"
              value={form.slug}
              onChange={(value) => updateField("slug", createSlug(value))}
              placeholder="argentina-home-2024-sin-dorsal"
              required
            />

            <p className="mt-2 text-sm text-gray-500">
              URL: /producto/{previewSlug || "nombre-del-producto"}
            </p>
          </div>

          <SelectField
            label="Categoría"
            value={form.category}
            onChange={(value) =>
              updateField("category", value as ProductCategory)
            }
            options={[
              ["camisetas", "Camisetas"],
              ["shorts", "Shorts"],
              ["buzos", "Buzos"],
              ["camperas", "Camperas"],
            ]}
          />

          <Field
            label="Equipo o selección"
            value={form.team}
            onChange={(value) => updateField("team", value)}
            placeholder="Argentina"
          />

          <Field
            label="Liga o grupo"
            value={form.league}
            onChange={(value) => updateField("league", value)}
            placeholder="Selecciones"
          />

          <Field
            label="Marca"
            value={form.brand}
            onChange={(value) => updateField("brand", value)}
            placeholder="Adidas"
          />

          <Field
            label="Versión"
            value={form.version}
            onChange={(value) => updateField("version", value)}
            placeholder="Jugador"
          />

          <Field
            label="Temporada"
            value={form.season}
            onChange={(value) => updateField("season", value)}
            placeholder="2024"
          />
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-black">
          Venta y disponibilidad
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Field
            label="Precio"
            type="number"
            value={form.price}
            onChange={(value) => updateField("price", value)}
            placeholder="39999"
            required
          />

          <Field
            label="Stock total"
            type="number"
            value={form.stock}
            onChange={(value) => updateField("stock", value)}
            placeholder="8"
            required
          />

          <SelectField
            label="Badge"
            value={form.badge}
            onChange={(value) => updateField("badge", value)}
            options={[
              ["Nuevo", "Nuevo"],
              ["Destacado", "Destacado"],
              ["Más vendido", "Más vendido"],
              ["Últimas unidades", "Últimas unidades"],
            ]}
          />

          <div>
            <p className="text-sm font-bold">
              Talles disponibles
            </p>

            <div className="mt-3 flex flex-wrap gap-3">
              {availableSizes.map((size) => {
                const selected = form.sizes.includes(size);

                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    aria-pressed={selected}
                    className={`min-w-14 rounded-xl border px-4 py-3 font-bold transition ${
                      selected
                        ? "border-black bg-black text-white"
                        : "border-gray-300 bg-white hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Toggle
            label="Producto activo"
            checked={form.isActive}
            onChange={(value) => updateField("isActive", value)}
          />

          <Toggle
            label="Destacado"
            checked={form.featured}
            onChange={(value) => updateField("featured", value)}
          />

          <Toggle
            label="Nuevo"
            checked={form.isNew}
            onChange={(value) => updateField("isNew", value)}
          />

          <Toggle
            label="Más vendido"
            checked={form.bestSeller}
            onChange={(value) => updateField("bestSeller", value)}
          />
        </div>
      </section>

      <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-black">
          Descripción y especificaciones
        </h2>

        <div className="mt-8">
          <label className="block">
            <span className="text-sm font-bold">
              Descripción
            </span>

            <textarea
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              rows={6}
              placeholder="Describí materiales, terminaciones, versión y características..."
              className="mt-2 w-full resize-y rounded-xl border border-gray-300 px-4 py-4 outline-none transition focus:border-black"
            />
          </label>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Field
            label="Tecnología"
            value={form.technology}
            onChange={(value) => updateField("technology", value)}
            placeholder="HEAT.RDY"
          />

          <Field
            label="Escudo"
            value={form.shield}
            onChange={(value) => updateField("shield", value)}
            placeholder="Termosellado"
          />

          <Field
            label="Calce"
            value={form.fit}
            onChange={(value) => updateField("fit", value)}
            placeholder="Slim Fit"
          />

          <Field
            label="Material"
            value={form.material}
            onChange={(value) => updateField("material", value)}
            placeholder="Poliéster premium"
          />

          <Toggle
            label="Incluye parche FIFA"
            checked={form.fifaPatch}
            onChange={(value) => updateField("fifaPatch", value)}
          />
        </div>
      </section>

      <section className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <ImagePlus size={28} />
        </div>

        <h2 className="mt-5 text-2xl font-black">
          Imágenes del producto
        </h2>

        <p className="mx-auto mt-3 max-w-xl leading-7 text-gray-500">
          La subida real de imágenes se conectará cuando integremos Supabase
          Storage. Por ahora dejamos preparado el espacio visual.
        </p>

        <button
          type="button"
          disabled
          className="mt-6 rounded-xl bg-gray-200 px-6 py-3 font-bold text-gray-500"
        >
          Subir imágenes próximamente
        </button>
      </section>

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-xl border border-black px-7 py-4 font-bold transition hover:bg-black hover:text-white"
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-7 py-4 font-bold text-white transition hover:bg-gray-800"
        >
          <Save size={19} />
          {submitted ? "Datos validados" : submitLabel}
        </button>
      </div>

      {submitted && (
        <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-4 font-semibold text-green-700">
          El formulario funciona correctamente. El guardado real se habilitará
          cuando conectemos Supabase.
        </div>
      )}
    </form>
  );
}

type FieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  type?: "text" | "number";
  required?: boolean;
  onChange: (value: string) => void;
};

function Field({
  label,
  value,
  placeholder,
  type = "text",
  required = false,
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
        required={required}
        placeholder={placeholder}
        min={type === "number" ? 0 : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-4 outline-none transition focus:border-black"
      />
    </label>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
};

function SelectField({
  label,
  value,
  options,
  onChange,
}: SelectFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-bold">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-4 outline-none transition focus:border-black"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

type ToggleProps = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

function Toggle({
  label,
  checked,
  onChange,
}: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-gray-200 p-4">
      <span className="font-semibold">
        {label}
      </span>

      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-black"
      />
    </label>
  );
}