type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionTitleProps) {
  const alignmentClasses =
    align === "center"
      ? "mx-auto items-center text-center"
      : "items-start text-left";

  return (
    <div
      className={`flex max-w-2xl flex-col ${alignmentClasses} ${className}`}
    >
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-3 text-4xl font-black sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-7 text-gray-500">
          {description}
        </p>
      )}
    </div>
  );
}