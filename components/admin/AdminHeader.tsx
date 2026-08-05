type Props = {
  title: string;
  description: string;
};

export default function AdminHeader({
  title,
  description,
}: Props) {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-black">
        {title}
      </h1>

      <p className="mt-2 text-gray-500">
        {description}
      </p>
    </div>
  );
}