import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Tips",
  description:
    "Insight praktis tentang strategi brand, kreativitas, dan pemasaran digital.",
};

const tips = [
  {
    category: "Konten",
    title: "Mulai membuat konten dari pertanyaan pelanggan",
    summary:
      "Catat pertanyaan yang sering masuk. Jawab satu per satu lewat foto, video singkat, atau cerita di media sosial.",
  },
  {
    category: "Branding",
    title: "Tunjukkan keunikan brand di tiap kanal",
    summary:
      "Nilai, proses, dan cerita di balik brand memberi audiens alasan untuk mengingat dan memilihnya.",
  },
  {
    category: "Iklan",
    title: "Tentukan tujuan sebelum mengeluarkan biaya iklan",
    summary:
      "Mulai kampanye dari satu tujuan sederhana, seperti mengenalkan layanan baru atau meningkatkan kunjungan ke website.",
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Catatan pemasaran
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Ide praktis untuk strategi digital.
      </h1>
      <p className="mt-6 max-w-[55ch] text-base leading-7 text-muted">
        Panduan singkat yang bisa dicoba tanpa harus memahami banyak istilah
        teknis.
      </p>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {tips.map((tip, index) => (
          <article
            key={tip.title}
            className="flex min-h-80 flex-col rounded-3xl border border-line bg-surface/40 p-7"
          >
            <span className="text-xs uppercase tracking-[0.16em] text-muted">
              {tip.category} · 0{index + 1}
            </span>
            <h2 className="heading-editorial mt-10 text-2xl">{tip.title}</h2>
            <p className="mt-4 text-sm leading-6 text-muted">{tip.summary}</p>
            <Link
              href="/layanan"
              className="mt-auto inline-flex items-center gap-2 pt-8 text-xs text-foreground/75 transition-colors hover:text-foreground"
            >
              Lihat layanan terkait{" "}
              <ArrowUpRight className="size-3" aria-hidden />
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">
        Artikel lengkap akan ditambahkan bertahap.
      </p>
    </main>
  );
}
