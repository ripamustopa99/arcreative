import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi ARCREATIVE untuk membicarakan kebutuhan strategi dan solusi digital brand atau bisnismu.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Mari mulai percakapan
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Ceritakan apa yang sedang kamu bangun.
      </h1>
      <p className="mt-6 max-w-[55ch] text-base leading-7 text-muted">
        Tidak perlu menyiapkan presentasi. Cerita singkat tentang brand, proyek,
        dan tantanganmu sudah cukup untuk memulai konsultasi.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border border-line bg-surface/50 p-7 transition-colors hover:bg-surface sm:p-9"
        >
          <MessageCircle className="size-6 text-foreground/80" aria-hidden />
          <h2 className="heading-editorial mt-10 text-3xl">WhatsApp</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Pilihan paling mudah untuk bertanya atau menjadwalkan konsultasi.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm">
            Mulai chat <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </a>
        <a
          href={`mailto:${site.email}`}
          className="group rounded-3xl border border-line bg-surface/50 p-7 transition-colors hover:bg-surface sm:p-9"
        >
          <Mail className="size-6 text-foreground/80" aria-hidden />
          <h2 className="heading-editorial mt-10 text-3xl">Email</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Kirim pertanyaan atau ringkasan kebutuhan digitalmu lewat email.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm">
            {site.email} <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </a>
      </div>
    </main>
  );
}
