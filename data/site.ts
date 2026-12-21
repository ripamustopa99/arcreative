/**
 * Data dummy situs. Ganti nilai di sini saat brand asli sudah ada.
 */
export const site = {
  name: "ARCREATIVE",
  tagline: "Architecting Creativity, Defining The Future.",
  description:
    "ARCREATIVE adalah digital creative agency yang menyatukan strategi, desain, konten, dan teknologi untuk membangun pengalaman digital yang bermakna.",
  url: "https://arcreative.com",
  email: "arcreativenetworking@gmail.com",
  whatsapp: {
    // Format internasional tanpa tanda + atau spasi
    number: "6281234567890",
    message: "Halo ARCREATIVE, saya ingin konsultasi tentang kebutuhan digital brand saya.",
  },
  social: {
    instagram: "https://instagram.com/arcreative",
    tiktok: "https://tiktok.com/@arcreative",
    facebook: "https://facebook.com/arcreative",
  },
  nav: [
    { label: "Layanan", href: "/layanan" },
    { label: "Paket", href: "/paket" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Tentang", href: "/tentang" },
    // Blog disembunyikan dari navigasi (halamannya tetap ada): { label: "Blog", href: "/blog" },
  ],
} as const;

export function whatsappUrl(message: string = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
