import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-24 text-slate-900">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-[clamp(64px,12vw,120px)] font-black tracking-tight text-slate-900">
          404
        </p>
        <p className="mt-4 text-xl font-semibold text-slate-900">
          Pagina nao encontrada
        </p>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Estamos trabalhando para consertar esta pagina. Por favor, volte mais
          tarde.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
          <Link
            href="/"
            className="text-sky-600 underline underline-offset-4 transition hover:text-sky-700"
          >
            Voltar para o inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
