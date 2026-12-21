import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { exampleProjects } from "@/data/home";
import { cn } from "@/lib/utils";

const toneClasses: Record<(typeof exampleProjects)[number]["tone"], string> = {
  terracotta: "bg-panel-terracotta",
  leaf: "bg-panel-leaf",
};

export function WorkPreview() {
  return (
    <section
      id="portofolio"
      aria-labelledby="work-preview-title"
      className="bg-soft-cream py-14 text-deep-brown md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] before:size-2 before:rounded-full before:bg-digital-lime">
              Cerita dan strategi digital
            </p>
            <h2
              id="work-preview-title"
              className="heading-editorial mt-4 max-w-2xl text-4xl sm:text-6xl"
            >
              Setiap brand punya cerita yang layak dikenali.
            </h2>
          </div>
          <div className="md:justify-self-end md:text-right">
            <p className="max-w-[48ch] text-sm leading-6 text-deep-brown/70 md:ml-auto">
              Kami merancang strategi, identitas, dan konten digital agar brand
              terhubung dengan audiens. Berikut contoh arah kreatif, bukan hasil
              klien.
            </p>
            <Link
              href="/portofolio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-deep-brown transition-opacity hover:opacity-70"
            >
              Lihat contoh pendekatan <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
          {exampleProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.1}>
              <article
                className={cn(
                  "relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl border border-on-accent/10 p-6 text-soft-cream sm:min-h-96 sm:p-10",
                  toneClasses[project.tone],
                )}
              >
                <span
                  aria-hidden
                  className="text-outline pointer-events-none absolute -bottom-4 right-4 text-[6.5rem] font-extrabold leading-none sm:-bottom-6 sm:text-[12rem]"
                >
                  0{index + 1}
                </span>
                <div className="relative flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.17em] text-on-accent/65">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-on-accent/15 px-3 py-1 text-[10px] text-on-accent/60">
                    CONTOH
                  </span>
                </div>
                <div className="relative mt-10 sm:mt-14">
                  <h3 className="heading-editorial max-w-lg text-3xl sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-[48ch] text-sm leading-6 text-on-accent/65">
                    {project.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-deep-brown/60">
          Contoh konsep, bukan klaim hasil dari klien.
        </p>
      </div>
    </section>
  );
}
