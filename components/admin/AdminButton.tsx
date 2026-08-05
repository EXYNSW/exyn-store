import Link from "next/link";
import { Plus } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
};

export default function AdminButton({
  href,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 font-semibold text-white transition hover:scale-[1.02]"
    >
      <Plus size={18} />

      {children}
    </Link>
  );
}