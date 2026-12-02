import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: { default: "Mon espace", template: "%s – Cabinio" },
  robots: { index: false, follow: false },
};

export default async function EspaceLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/connexion");

  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
          <Link href="/espace" className="font-serif text-2xl tracking-tight">
            Cabinio
          </Link>
          <nav aria-label="Espace" className="flex items-center gap-5 text-sm">
            <Link href="/espace" className="py-2 underline-offset-4 hover:underline">
              Dossiers
            </Link>
            <Link href="/espace/compte" className="py-2 underline-offset-4 hover:underline">
              Compte
            </Link>
          </nav>
        </div>
      </header>
      <main id="contenu" className="mx-auto max-w-5xl px-5 py-10 sm:px-8 md:py-14">
        {children}
      </main>
    </>
  );
}
