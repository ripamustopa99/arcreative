/**
 * Gambar latar section (satu perlakuan untuk semua: monokrom + lapisan navy).
 *
 * Untuk memakai foto miniatur UMKM, unduh manual dari Pexels (bebas dipakai
 * komersial, tanpa atribusi) lalu simpan di public/images dengan nama di bawah,
 * kemudian ganti nilai `showcase` dan `cta`:
 *
 *   umkm-miniatur-bengkel.jpg  https://www.pexels.com/photo/rustic-miniature-workshop-scene-with-craftsman-32259582/
 *   umkm-miniatur-jalan.jpg    https://www.pexels.com/photo/car-with-luggage-in-a-narrow-alley-20068524/
 *   umkm-miniatur-desa.jpg     https://www.pexels.com/photo/intricate-miniature-village-model-diorama-37441723/
 */
const heroImage = "/images/hero-background-gradient.png";

/** Foto latar panel tiap langkah di "Cara kerja" (kunci = nomor langkah). */
export const stepBackgrounds: Record<string, string> = {
  "01": "/images/baso-aci.png",
  "02": "/images/kopi-2.png",
  "03": "/images/jaket-kulit.png",
  "04": heroImage,
};

export const sectionBackgrounds = {
  hero: heroImage,
  // Ganti ke "/images/umkm-miniatur-bengkel.jpg" setelah file diunduh.
  showcase: heroImage,
  // Ganti ke "/images/umkm-miniatur-jalan.jpg" setelah file diunduh.
  cta: heroImage,
} as const;
