"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { Reveal } from "@/components/ui/reveal";
import { SectionBg } from "@/components/ui/section-bg";
import { sectionBackgrounds } from "@/data/backgrounds";
import { valuePoints } from "@/data/home";
import { useHydratedReducedMotion } from "@/components/ui/use-hydrated-reduced-motion";

function ValueList() {
  return (
    <div className="divide-y divide-on-accent/15 border-y border-on-accent/15">
      {valuePoints.map((point) => (
        <article key={point.number} className="grid gap-2 py-3 sm:grid-cols-2">
          <h3 className="heading-editorial text-xl sm:text-2xl">
            {point.title}
          </h3>
          <p className="text-sm leading-6 text-muted">{point.description}</p>
        </article>
      ))}
    </div>
  );
}

export function ValueShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    // Section lebih pendek dari layar, jadi progres dihitung selama section
    // melintasi viewport (bukan saat menempel di atas).
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.3,
    restDelta: 0.0005,
  });
  // Isi layar HP bergulir saat section berada di tengah layar.
  const y = useTransform(smooth, [0.2, 0.8], ["0%", "-22%"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="value-showcase-title"
      className="relative isolate overflow-hidden bg-panel-maroon py-14 md:pb-8 md:pt-20"
    >
      <SectionBg
        src={sectionBackgrounds.showcase}
        position="30% center"
        overlayClassName="bg-panel-maroon/85"
      />
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-72 top-0 size-[34rem] rounded-full border border-on-accent/[0.06]" />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-x-0 -inset-y-8 rounded-3xl border border-on-accent/10" />
            <div className="relative overflow-hidden rounded-3xl border border-on-accent/20 bg-background p-2.5 shadow-2xl shadow-shadow/30">
              <div className="overflow-hidden rounded-2xl bg-mockup-surface">
                <div className="flex items-center justify-between border-b border-on-accent/10 px-5 py-4">
                  <span className="text-xs font-semibold tracking-wide">
                    ARCREATIVE
                  </span>
                  <span className="size-2 rounded-full bg-mockup-highlight" />
                </div>
                <LazyMotion features={domAnimation} strict>
                  <m.div
                    style={{ y: reduce ? 0 : y, willChange: "transform" }}
                    className="space-y-3 p-4"
                  >
                    <div className="rounded-xl bg-panel-leaf p-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-on-accent/60">
                        Strategi digital yang terarah
                      </p>
                      <div className="mockup-product-visual mt-6 flex h-24 items-end rounded-lg p-3">
                        <span className="text-xs text-on-accent/75">
                          Dibuat dengan sepenuh hati
                        </span>
                      </div>
                    </div>
                    {["Identitas brand", "Konten digital", "Kampanye aktif"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className="flex items-center gap-3 rounded-lg border border-on-accent/10 bg-on-accent/[0.04] p-2.5"
                        >
                          <span className="flex size-8 items-center justify-center rounded-full bg-on-accent/10">
                            <Check className="size-4 text-on-accent/70" aria-hidden />
                          </span>
                          <span className="text-xs text-on-accent/80">{item}</span>
                          <span className="ml-auto text-[10px] text-on-accent/40">
                            0{index + 1}
                          </span>
                        </div>
                      ),
                    )}
                  </m.div>
                </LazyMotion>
              </div>
            </div>
            <p className="mt-5 text-center text-xs text-on-accent/50">
              Contoh tampilan perencanaan promosi
            </p>
          </div>

          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.2em] text-digital-lime">
                Untuk brand yang ingin berkembang
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="value-showcase-title"
                className="heading-editorial mt-4 max-w-2xl text-4xl sm:text-5xl lg:text-5xl"
              >
                Promosi yang pas, bukan yang paling ramai.
              </h2>
            </Reveal>
            <p className="mt-4 max-w-[48ch] text-sm leading-6 text-on-accent/65">
              Setiap brand punya karakter, audiens, dan tujuan berbeda. Kami
              bantu memilih solusi digital yang relevan, lalu menjelaskan apa
              yang dikerjakan dan alasannya.
            </p>
            <div className="mt-6">
              <ValueList />
            </div>
            <Link
              href="/layanan"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-on-accent transition-opacity hover:opacity-70"
            >
              Kenali layanan kami
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
