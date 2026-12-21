import Image from "next/image";
import { cn } from "@/lib/utils";

type SectionBgProps = {
  src: string;
  /** Muat lebih awal (untuk gambar di bagian atas halaman). */
  preload?: boolean;
  /** Titik fokus gambar saat dipotong, mis. "center" atau "70% 40%". */
  position?: string;
  /** true: foto dijadikan monokrom supaya menyatu dengan palet navy. */
  mono?: boolean;
  /** Kelas untuk lapisan navy di atas gambar (atur kepekatan). */
  overlayClassName?: string;
  className?: string;
};

/**
 * Latar gambar satu perlakuan untuk semua section: gambar + lapisan navy.
 * Letakkan di dalam section yang `relative isolate overflow-hidden`.
 * Dekoratif saja, disembunyikan dari pembaca layar.
 */
export function SectionBg({
  src,
  preload,
  position = "center",
  mono = true,
  overlayClassName,
  className,
}: SectionBgProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      <Image
        src={src}
        alt=""
        fill
        preload={preload}
        sizes="100vw"
        style={{ objectPosition: position }}
        className={cn("object-cover", mono && "grayscale")}
      />
      <div className={cn("absolute inset-0 bg-background/75", overlayClassName)} />
    </div>
  );
}
