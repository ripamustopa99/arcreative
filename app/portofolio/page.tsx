import type { Metadata } from "next";
import { exampleProjects } from "@/data/home";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Contoh pendekatan kreatif ARCREATIVE dalam strategi, identitas, konten, dan pengalaman digital.",
};

const toneClasses: Record<(typeof exampleProjects)[number]["tone"], string> = {
  terracotta: "bg-panel-terracotta",
  leaf: "bg-panel-leaf",
};

export default function PortfolioPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Portofolio & studi kasus
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Setiap strategi berawal dari cerita brand.
      </h1>
      <p className="mt-6 max-w-[55ch] text-base leading-7 text-muted">
        Kami sedang membangun portofolio. Untuk sekarang, halaman ini
        menampilkan contoh arah kreatif—bukan hasil pekerjaan klien.
      </p>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {exampleProjects.map((project) => (
          <article
            key={project.name}
            className={cn(
              "flex min-h-96 flex-col justify-between rounded-3xl border border-on-accent/10 p-8 sm:p-10",
              toneClasses[project.tone],
            )}
          >
            <span className="text-xs uppercase tracking-[0.17em] text-on-accent/65">
              {project.category} · Konsep
            </span>
            <div className="mt-16">
              <h2 className="heading-editorial max-w-lg text-3xl sm:text-4xl">
                {project.name}
              </h2>
              <p className="mt-4 max-w-[48ch] text-sm leading-6 text-on-accent/65">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs text-muted">
        Tidak ada angka atau testimoni yang diklaim sebagai hasil aktual.
      </p>
    </main>
  );
}
