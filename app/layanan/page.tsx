import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceHighlights } from "@/data/home";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Solusi digital kreatif untuk brand dan bisnis: strategi, identitas, konten, media sosial, iklan, dan website.",
};

const additionalServices = [
  "Strategi e-commerce & marketplace",
  "Website dan pengalaman digital",
  "Copywriting dan penulisan konten",
  "Kolaborasi kreator & KOL",
  "Pelatihan strategi digital",
];

export default function ServicesPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Layanan kreatif digital
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Solusi kreatif untuk kebutuhan digital.
      </h1>
      <p className="mt-6 max-w-[55ch] text-base leading-7 text-muted">
        Pilih solusi yang sesuai tujuan brandmu. Kami bisa mulai dari satu
        kebutuhan atau merangkai layanan menjadi strategi yang utuh.
      </p>

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {serviceHighlights.map((service) => (
          <article
            key={service.number}
            className="rounded-3xl border border-line bg-surface/50 p-7 sm:p-9"
          >
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              {service.tag}
            </p>
            <h2 className="heading-editorial mt-8 text-3xl">
              {service.title}
            </h2>
            <p className="mt-3 max-w-[45ch] text-sm leading-6 text-muted">
              {service.description}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="heading-editorial text-3xl">Bantuan lainnya</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {additionalServices.map((service) => (
            <li
              key={service}
              className="rounded-2xl border border-line px-5 py-4 text-sm text-foreground/80"
            >
              {service}
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/kontak"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
      >
        Bicarakan kebutuhanmu <ArrowRight className="size-4" aria-hidden />
      </Link>
    </main>
  );
}
