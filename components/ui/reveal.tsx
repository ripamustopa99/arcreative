"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  LazyMotion,
  domAnimation,
  useInView,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Jeda dalam detik, dipakai untuk efek stagger. */
  delay?: number;
  /** Jarak geser awal (px) sebelum naik ke posisi akhir. */
  y?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fade-up halus saat masuk viewport.
 *
 * - Konten selalu terlihat saat render server dan sebelum hidrasi (aman untuk
 *   SEO dan tanpa JS).
 * - Setelah hidrasi, hanya elemen yang masih di bawah layar yang disembunyikan,
 *   lalu dianimasikan saat masuk viewport. Elemen yang sudah terlihat saat muat
 *   dibiarkan, jadi tidak ada kedipan.
 * - Hanya menganimasikan transform + opacity; mati bila prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Sudah terlihat (atau sudah terlewati) saat muat: biarkan apa adanya.
    if (rect.top < window.innerHeight * 0.92) return;
    setArmed(true);
  }, [reduce]);

  const hidden = armed && !inView;

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        ref={ref}
        data-reveal
        className={className}
        initial={false}
        animate={hidden ? { opacity: 0, y } : { opacity: 1, y: 0 }}
        transition={
          hidden
            ? { duration: 0 }
            : { duration: 0.9, delay, ease: EASE }
        }
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}
