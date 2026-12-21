import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali ARCREATIVE, digital creative agency yang menyatukan strategi, kreativitas, desain, dan teknologi.",
};

const values = [
  {
    title: "Mengerti sebelum menawarkan",
    description:
      "Kami memahami tujuan brand dan audiens sebelum menyarankan solusi digital.",
  },
  {
    title: "Jelas dalam setiap langkah",
    description:
      "Lingkup, proses, dan hasil kerja dijelaskan dengan bahasa yang mudah dipahami.",
  },
  {
    title: "Tumbuh bersama",
    description:
      "Kami membangun kolaborasi berkelanjutan dan menumbuhkan solusi bersama.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Tentang ARCREATIVE
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Ide kreatif layak jadi pengalaman digital.
      </h1>
      <div className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-16">
        <p className="text-lg leading-8 text-foreground/85">
          ARCREATIVE adalah digital creative agency yang menghubungkan ide,
          manusia, dan teknologi untuk membentuk pengalaman digital yang
          bermakna.
        </p>
        <p className="text-sm leading-7 text-muted">
          Kami menerjemahkan kebutuhan brand menjadi strategi, desain, konten,
          dan solusi digital yang relevan. Setiap langkah dirancang dengan
          tujuan jelas dan dikerjakan secara kolaboratif.
        </p>
      </div>
      <section className="mt-16">
        <h2 className="heading-editorial text-3xl">Cara kami bekerja</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="rounded-3xl border border-line bg-surface/40 p-7"
            >
              <p className="text-xs text-muted">0{index + 1}</p>
              <h3 className="heading-editorial mt-10 text-2xl">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
