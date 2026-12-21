"use client";

import Image from "next/image";
import {
  LazyMotion,
  domAnimation,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { Reveal } from "@/components/ui/reveal";
import { heroCases, type HeroCase } from "@/data/hero";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/components/ui/use-hydrated-reduced-motion";

/** Ubah ke false untuk menampilkan kartu navy polos tanpa foto produk. */
const SHOW_PRODUCT_PHOTOS = true;

const toneClass: Record<HeroCase["tone"], string> = {
  terracotta: "bg-panel-terracotta",
  leaf: "bg-panel-leaf",
  indigo: "bg-panel-indigo",
  maroon: "bg-panel-maroon",
};

/** Posisi, kemiringan, dan kecepatan parallax tiap kartu (urut sesuai data). */
const layout = [
  { pos: "left-0 top-0 w-[78%]", rotate: "-rotate-3", speed: 30, delay: 0.3 },
  { pos: "right-0 top-[32%] w-[72%]", rotate: "rotate-2", speed: 70, delay: 0.45 },
  { pos: "bottom-0 left-[8%] w-[70%]", rotate: "-rotate-1", speed: 110, delay: 0.6 },
];

type MockupCardProps = {
  item: HeroCase;
  config: (typeof layout)[number];
};

function MockupCard({ item, config }: MockupCardProps) {
  const backgroundSrc =
    item.metric === "01"
      ? "/images/jaket-kulit.png"
      : item.metric === "02"
        ? "/images/kopi-2.png"
        : item.metric === "03"
          ? "/images/baso-aci.png"
          : undefined;
  const reduce = useHydratedReducedMotion();
  const { scrollY } = useScroll();
  // Kartu bergeser turun pelan saat scroll, jadi tampak lebih lambat dari teks.
  const target = useTransform(scrollY, [0, 700], [0, config.speed]);
  // Kartu yang lebih jauh (speed besar) dibuat sedikit lebih lembek
  // supaya tertinggal lebih lama dan terasa berlapis.
  const y = useSpring(target, {
    stiffness: 140 - config.speed * 0.7,
    damping: 28,
    mass: 0.5,
    restDelta: 0.1,
  });

  return (
    <m.div
      style={{ y: reduce ? 0 : y, willChange: "transform" }}
      className={cn("absolute", config.pos)}
    >
      <Reveal delay={config.delay}>
        <article
          className={cn(
            "relative isolate overflow-hidden rounded-2xl border border-line p-4 shadow-2xl shadow-shadow/40 sm:p-6",
            toneClass[item.tone],
            config.rotate,
          )}
        >
          {SHOW_PRODUCT_PHOTOS && backgroundSrc && (
            <>
              <Image
                src={backgroundSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 80vw, 350px"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/25"
              />
            </>
          )}
          <div className="relative z-10 text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.5)]">
            <p className="text-xs uppercase tracking-[0.18em] text-white/80">
              {item.category}
            </p>
            <p className="heading-editorial mt-1 text-lg">{item.brand}</p>
            <p className="heading-editorial mt-4 text-5xl sm:mt-6 sm:text-6xl">
              {item.metric}
            </p>
            <p className="mt-2 max-w-[24ch] text-sm text-white/85">{item.label}</p>
          </div>
        </article>
      </Reveal>
    </m.div>
  );
}

export function HeroMockup() {
  return (
    <LazyMotion features={domAnimation} strict>
      <div
        role="group"
        aria-label="Contoh elemen promosi"
        className="relative mx-auto h-[400px] w-full max-w-md sm:h-[540px]"
      >
        {heroCases.map((item, i) => {
          const config = layout[i];
          if (!config) return null;
          return <MockupCard key={item.brand} item={item} config={config} />;
        })}
      </div>
    </LazyMotion>
  );
}
