import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const primary =
    "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-blue-500/40 hover:shadow-2xl";

  const secondary =
    "border border-white/15 bg-white/5 text-white hover:border-blue-500 hover:bg-blue-500/10";

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 rounded-xl px-7 py-4 text-base font-semibold transition-all duration-300 hover:-translate-y-1 ${
        variant === "primary" ? primary : secondary
      }`}
    >
      {children}
      <span className="text-lg">&rarr;</span>
    </Link>
  );
}
