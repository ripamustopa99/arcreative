# Karya Lokal

Website agensi promosi untuk UMKM, dibangun dengan Next.js App Router, TypeScript,
Tailwind CSS, Motion, dan Lenis. Gaya visualnya editorial gelap dengan ornamen
Kawung, parallax halus, dan alur kerja horizontal yang ter-pin di desktop.

## Menjalankan proyek

```bash
pnpm install
pnpm dev
```

Perintah lain:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Halaman

- `/` — halaman utama dan ringkasan layanan
- `/layanan` — layanan promosi
- `/paket` — pilihan paket pendampingan
- `/portofolio` — contoh pendekatan kreatif
- `/tentang` — misi dan nilai kerja
- `/blog` — tips pemasaran praktis
- `/faq` — pertanyaan umum
- `/kontak` — kanal konsultasi

Konten terstruktur berada di `data/`, komponen tampilan di `components/`, dan
halaman di `app/`. Animasi menghormati preferensi `prefers-reduced-motion`;
bagian alur kerja otomatis menjadi kartu bertumpuk di layar kecil.

## Mengubah palet warna

Semua warna situs dikelola sebagai CSS variables di bagian `:root` pada
`app/globals.css`. Ubah warna latar (`--background`), teks (`--foreground`),
permukaan (`--surface`), panel aksen (`--panel-*`), dan token mockup di sana.
Komponen memakai token Tailwind semantik, jadi warna tidak perlu diganti satu
per satu di tiap halaman. Ornamen Kawung menggunakan warna teks utama sebagai
mask supaya ikut berubah mengikuti tema.

## Sebelum peluncuran

Ganti nama, alamat situs, email, WhatsApp, dan tautan sosial contoh pada
`data/site.ts`. Portofolio dan contoh visual saat ini bukan hasil klien nyata;
ganti hanya setelah ada studi kasus dan izin publikasi. Harga belum ditetapkan,
sehingga halaman paket meminta konsultasi untuk penawaran sesuai lingkup kerja.
