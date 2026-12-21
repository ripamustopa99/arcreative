"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/data/site";

const projectTypes = [
  "Brand identity",
  "Website & aplikasi",
  "Konten & media sosial",
  "Iklan digital",
  "Strategi kreatif",
];

const budgets = [
  "Belum ditentukan",
  "Di bawah Rp5 juta",
  "Rp5 - 15 juta",
  "Rp15 - 50 juta",
  "Di atas Rp50 juta",
];

const field =
  "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-digital-lime focus:outline-none";
const label = "block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted";

/**
 * Form tanpa backend: isian disusun jadi pesan lalu membuka WhatsApp.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const message = [
      "Halo ARCREATIVE, saya ingin berdiskusi tentang proyek.",
      "",
      `Nama: ${get("nama")}`,
      `Email: ${get("email")}`,
      `Jenis proyek: ${get("proyek")}`,
      `Kisaran anggaran: ${get("anggaran")}`,
      "",
      `Detail: ${get("detail")}`,
    ].join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="nama" className={label}>
          Nama lengkap
        </label>
        <input
          id="nama"
          name="nama"
          type="text"
          required
          autoComplete="name"
          placeholder="Nama Anda"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nama@email.com"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="proyek" className={label}>
          Jenis proyek
        </label>
        <select id="proyek" name="proyek" className={field} defaultValue={projectTypes[0]}>
          {projectTypes.map((item) => (
            <option key={item} value={item} className="bg-background">
              {item}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="anggaran" className={label}>
          Kisaran anggaran
        </label>
        <select id="anggaran" name="anggaran" className={field} defaultValue={budgets[0]}>
          {budgets.map((item) => (
            <option key={item} value={item} className="bg-background">
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="detail" className={label}>
          Detail proyek
        </label>
        <textarea
          id="detail"
          name="detail"
          required
          rows={5}
          placeholder="Ceritakan singkat kebutuhan dan tujuan Anda"
          className={field}
        />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 self-start rounded-full bg-digital-lime py-1.5 pl-2 pr-6 text-xs font-semibold uppercase tracking-[0.08em] text-background transition-opacity hover:opacity-90"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-background text-digital-lime transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="size-4" aria-hidden />
          </span>
          Kirim lewat WhatsApp
        </button>
        <p role="status" className="text-xs text-muted">
          {sent
            ? "WhatsApp dibuka di tab baru. Tekan kirim di sana untuk melanjutkan."
            : "Pesan disusun otomatis lalu dibuka di WhatsApp."}
        </p>
      </div>
    </form>
  );
}
