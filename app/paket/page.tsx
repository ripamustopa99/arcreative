import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Paket",
  description:
    "Pilih lingkup kolaborasi digital yang sesuai tujuan, kebutuhan, dan anggaran brand atau bisnismu.",
};

const packages = [
  {
    name: "Mulai",
    description: "Fokus pada satu kebutuhan digital yang paling penting.",
    items: ["Sesi konsultasi", "Satu fokus layanan", "Rencana kerja sederhana"],
  },
  {
    name: "Tumbuh",
    description: "Bangun kehadiran digital yang lebih konsisten.",
    items: [
      "Strategi konten bulanan",
      "Dukungan beberapa kanal",
      "Evaluasi dan laporan berkala",
    ],
    featured: true,
  },
  {
    name: "Custom",
    description: "Rancang kolaborasi sesuai kebutuhan dan target brandmu.",
    items: [
      "Ruang lingkup fleksibel",
      "Prioritas sesuai anggaran",
      "Pendampingan sesuai kebutuhan",
    ],
  },
] as const;

export default function PackagesPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Paket pendampingan
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Mulai dari yang paling dibutuhkan.
      </h1>
      <p className="mt-6 max-w-[55ch] text-base leading-7 text-muted">
        Setiap proyek punya skala dan anggaran berbeda. Kita tentukan lingkup
        kerja serta biayanya bersama sebelum mulai—tanpa biaya tersembunyi.
      </p>

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {packages.map((item) => (
          <article
            key={item.name}
            className={`rounded-3xl border p-7 sm:p-9 ${
              item.name === "Tumbuh"
                ? "border-on-accent/30 bg-surface"
                : "border-line bg-surface/40"
            }`}
          >
            {item.name === "Tumbuh" && (
              <p className="text-xs uppercase tracking-[0.16em] text-on-accent/60">
                Pilihan fleksibel
              </p>
            )}
            <h2 className="heading-editorial mt-4 text-3xl">{item.name}</h2>
            <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
              {item.description}
            </p>
            <p className="mt-7 border-y border-line py-4 text-sm text-foreground">
              Penawaran sesuai kebutuhan
            </p>
            <ul className="mt-5 space-y-3">
              {item.items.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-muted"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-foreground/70"
                    aria-hidden
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              href="/kontak"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium"
            >
              Diskusikan paket <ArrowRight className="size-4" aria-hidden />
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-5 text-xs leading-5 text-muted">
        Biaya final akan dijelaskan setelah kebutuhan dan lingkup pekerjaan
        disepakati.
      </p>
    </main>
  );
}
