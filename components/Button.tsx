import Link from "next/link";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light";
}) {
  const styles =
    variant === "primary"
      ? "bg-sapin text-white hover:bg-sapin-deep"
      : "bg-white text-sapin-deep hover:bg-sapin-soft";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-base font-medium transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}
