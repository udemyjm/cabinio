import type { AuthState } from "@/app/connexion/actions";

export function FormMessage({ state }: { state: AuthState }) {
  return (
    <div aria-live="polite" className="min-h-6">
      {state.error && (
        <p role="alert" className="rounded-md border border-[#b4442f]/40 bg-[#fbeeea] px-4 py-3 text-[#8a2f1d]">
          {state.error}
        </p>
      )}
      {state.info && (
        <p role="status" className="rounded-md border border-sapin/30 bg-sapin-soft px-4 py-3 text-sapin-deep">
          {state.info}
        </p>
      )}
    </div>
  );
}
