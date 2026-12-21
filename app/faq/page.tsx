import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tanya Jawab",
  description:
    "Jawaban tentang biaya, proses kerja, dan solusi digital ARCREATIVE.",
};

const questions = [
  {
    question: "Apakah bisa mulai dengan anggaran kecil?",
    answer:
      "Bisa. Kita mulai dengan memahami prioritas dan menyusun lingkup kerja yang sesuai kebutuhan serta anggaranmu.",
  },
  {
    question: "Berapa lama sampai terlihat hasilnya?",
    answer:
      "Waktunya berbeda untuk tiap proyek dan kanal digital. Kami sepakati tujuan serta indikator yang realistis sebelum mulai, lalu meninjau perkembangannya bersama.",
  },
  {
    question: "Apakah harus mengambil semua layanan?",
    answer:
      "Tidak. Kamu bisa memilih satu solusi terlebih dahulu, seperti identitas brand, konten digital, strategi media sosial, atau website.",
  },
  {
    question: "Bagaimana cara mengetahui biayanya?",
    answer:
      "Setelah konsultasi awal, kami jelaskan lingkup kerja dan biaya secara terbuka. Pekerjaan hanya dimulai setelah kamu menyetujuinya.",
  },
  {
    question: "Apakah konsultasi awal berbayar?",
    answer:
      "Konsultasi awal untuk memahami kebutuhan dan menjelaskan pilihan layanan tidak dipungut biaya.",
  },
];

export default function FAQPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-24 pt-32 md:pb-32">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        Pertanyaan umum
      </p>
      <h1 className="heading-editorial mt-5 max-w-5xl text-5xl sm:text-7xl">
        Sebelum kita mulai.
      </h1>
      <div className="mt-12 max-w-4xl divide-y divide-line border-y border-line">
        {questions.map((item, index) => (
          <details key={item.question} className="group py-6">
            <summary className="flex cursor-pointer list-none items-start gap-6">
              <span className="mt-1 text-xs text-muted">0{index + 1}</span>
              <span className="heading-editorial flex-1 text-xl sm:text-2xl">
                {item.question}
              </span>
              <span className="text-xl text-muted transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="ml-10 mt-4 max-w-[60ch] text-sm leading-7 text-muted sm:ml-12">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </main>
  );
}
