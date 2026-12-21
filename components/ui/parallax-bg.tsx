"use client";

import { useRef } from "react";
import {
  LazyMotion,
  domAnimation,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/components/ui/use-hydrated-reduced-motion";

type ParallaxBgProps = {
  src: string;
  className?: string;
  /** Seberapa jauh gambar bergeser (persen tinggi), kecil = halus. */
  amplitude?: number;
  /** Opasitas gambar, 0 sampai 1. */
  opacity?: number;
};

/**
 * Latar dekoratif ber-parallax. Letakkan di dalam elemen `relative`.
 * Dekoratif saja: disembunyikan dari pembaca layar.
 */
export function ParallaxBg({
  src,
  className,
  amplitude = 8,
  opacity = 0.08,
}: ParallaxBgProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Spring melembutkan gerak supaya terasa mengalir, bukan menempel ke scroll.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
    restDelta: 0.0005,
  });
  const y = useTransform(smooth, [0, 1], [`-${amplitude}%`, `${amplitude}%`]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <LazyMotion features={domAnimation} strict>
        <m.div
          style={{
            y: reduce ? 0 : y,
            opacity,
            willChange: "transform",
            backgroundColor: "var(--foreground)",
            maskImage: `url('${src}')`,
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "cover",
            WebkitMaskImage: `url('${src}')`,
            WebkitMaskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "cover",
          }}
          className="absolute inset-x-0 -inset-y-[15%]"
        />
      </LazyMotion>
    </div>
  );
}
