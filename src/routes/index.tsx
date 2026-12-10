import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fc] px-6 py-12">
      <section className="w-full max-w-xl overflow-hidden rounded-3xl bg-white text-center shadow-xl">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=85"
          alt="Fotografia de um gatinho"
          className="h-80 w-full object-cover"
        />
        <div className="px-8 py-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-500">
            Olá!
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Um gatinho para alegrar o teu dia 🐾
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Bem-vindo ao Ola Connect!
          </p>
        </div>
      </section>
    </main>
  );
}
