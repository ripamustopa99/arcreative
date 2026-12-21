"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import { workSteps } from "@/data/home";
import { cn } from "@/lib/utils";
import { stepBackgrounds } from "@/data/backgrounds";
import { useHydratedReducedMotion } from "@/components/ui/use-hydrated-reduced-motion";

const toneClasses: Record<(typeof workSteps)[number]["tone"], string> = {
  leaf: "bg-panel-leaf",
  maroon: "bg-panel-maroon",
  indigo: "bg-panel-indigo",
  terracotta: "bg-panel-terracotta",
};

function StepCard({ step }: { step: (typeof workSteps)[number] }) {
  return (
    <article className="grid h-full w-full shrink-0 grid-cols-1 items-center gap-6 px-4 py-6 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:px-12 md:py-10 lg:px-20">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          Langkah {step.number} / 04
        </p>
        <h3 className="heading-editorial mt-4 text-3xl sm:mt-5 sm:text-5xl lg:text-6xl">
          {step.title}
        </h3>
        <p className="mt-5 max-w-[42ch] text-sm leading-7 text-muted sm:text-base">
          {step.description}
        </p>
        <p className="mt-8 inline-flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-foreground/80">
          <span className="size-2 rounded-full bg-digital-lime" />
          {step.label}
        </p>
      </div>

      <div
        className={cn(
          "relative isolate flex min-h-48 items-center justify-center overflow-hidden rounded-3xl border border-on-accent/10 p-4 sm:min-h-80 sm:p-10",
          toneClasses[step.tone],
        )}
      >
        <div
          aria-hidden
          className="absolute -right-12 -top-16 size-72 rounded-full bg-on-accent/[0.06]"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -left-14 size-48 rounded-full bg-digital-lime/10"
        />
        <span
          aria-hidden
          className="text-outline pointer-events-none absolute bottom-0 right-4 text-[9rem] font-extrabold leading-none sm:text-[13rem]"
        >
          {step.number}
        </span>
        {stepBackgrounds[step.number] && (
          <>
            <Image
              src={stepBackgrounds[step.number] as string}
              alt=""
              fill
              sizes="(max-width: 768px) 90vw, 50vw"
              className="-z-10 object-cover opacity-70 grayscale"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-background/80 via-background/45 to-background/35" />
          </>
        )}
        <div className="relative w-full max-w-md rounded-2xl border border-on-accent/15 bg-background/85 p-4 sm:p-7">
          <div className="flex items-center justify-between border-b border-on-accent/10 pb-4">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              ARCREATIVE
            </p>
            <span className="text-xs text-muted">{step.number} — 04</span>
          </div>
          <p className="heading-editorial mt-6 text-2xl sm:text-3xl">
            {step.label}
          </p>
          <div className="mt-6 grid gap-2">
            {step.visual.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-lg border border-on-accent/10 bg-on-accent/[0.04] px-3 py-2.5 sm:px-4 sm:py-3"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-on-accent/10 text-[10px] text-muted">
                  0{index + 1}
                </span>
                <span className="text-sm text-foreground/85">{item}</span>
                <ArrowRight className="ml-auto size-4 text-muted" aria-hidden />
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function StackedSteps() {
  return (
    <div className="mx-auto grid max-w-7xl gap-4 px-4 md:gap-6 md:px-6">
      {workSteps.map((step) => (
        <div
          key={step.number}
          className="m-reveal overflow-hidden rounded-2xl border border-on-accent/10 bg-surface/40"
        >
          <StepCard step={step} />
        </div>
      ))}
    </div>
  );
}

/**
 * Pembungkus tiap langkah pada track horizontal. Kartu yang sedang aktif
 * tampil penuh; kartu yang bergeser pergi atau datang memudar dan mengecil
 * sedikit, mengikuti progres scroll.
 */
function StepSlide({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const last = workSteps.length - 1;
  const center = index / last;
  const gap = 1 / last;
  const range = [center - gap, center, center + gap];
  const opacity = useTransform(progress, range, [0.3, 1, 0.3]);
  const scale = useTransform(progress, range, [0.94, 1, 0.94]);

  return (
    <m.div
      style={{ opacity, scale, willChange: "transform, opacity" }}
      className="w-1/4"
    >
      {children}
    </m.div>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // Spring melembutkan geser horizontal supaya mengalir mengikuti scroll.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
    restDelta: 0.0005,
  });
  const x = useTransform(smooth, [0, 1], ["0%", "-75%"]);

  return (
    <section
      id="cara-kerja"
      aria-labelledby="how-it-works-title"
      className="relative py-14 md:py-0"
    >
      <div className="mx-auto max-w-7xl px-6 pb-6 md:pb-0 md:pt-24">
        <p className="text-xs uppercase tracking-[0.2em] text-digital-lime">
          Cara kerja
        </p>
        <h2
          id="how-it-works-title"
          className="heading-editorial mt-4 max-w-3xl text-4xl sm:text-5xl"
        >
          Promosi terasa lebih mudah saat langkahnya jelas.
        </h2>
      </div>

      {reduce ? (
        <StackedSteps />
      ) : (
        <>
          <div className="md:hidden">
            <StackedSteps />
          </div>
          <div
            ref={sectionRef}
            className="relative hidden h-[400vh] md:block"
          >
            <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
              <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 pb-7">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Dari obrolan sampai laporan
                </p>
                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  Gulir untuk lanjut <ArrowDown className="size-3" aria-hidden />
                </span>
              </div>
              <LazyMotion features={domAnimation} strict>
                <m.div
                  style={{ x, willChange: "transform" }}
                  className="flex w-[400%] items-stretch"
                >
                  {workSteps.map((step, index) => (
                    <StepSlide
                      key={step.number}
                      index={index}
                      progress={smooth}
                    >
                      <StepCard step={step} />
                    </StepSlide>
                  ))}
                </m.div>
              </LazyMotion>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
