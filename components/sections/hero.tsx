import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { RotatingBadge } from "@/components/ui/rotating-badge";
import { HeroIntro, HeroWords } from "@/components/providers/route-motion";
import { sectionBackgrounds } from "@/data/backgrounds";
import { whatsappUrl } from "@/data/site";
import { HeroMockup } from "./hero-mockup";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background pb-16 pt-24 md:pb-32 md:pt-36">
      <div aria-hidden className="hero-bg-enter pointer-events-none absolute inset-0">
        <Image
          src={sectionBackgrounds.hero}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[65%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-background/45 bg-gradient-to-t from-background/90 via-background/30 to-background/20 md:bg-background/10 md:via-background/35 md:to-transparent" />
      </div>

      <div
        aria-hidden
        className="absolute left-8 top-1/2 hidden -translate-y-1/2 flex-col gap-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted 2xl:flex"
      >
        <span>IG</span>
        <span>IN</span>
        <span>X</span>
        <span>YT</span>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 md:gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="order-2 lg:order-1">
          <HeroIntro variant="visual">
            <div className="relative">
              <HeroMockup />
              <RotatingBadge className="absolute -bottom-8 -left-2 z-10 hidden text-muted md:block" />
            </div>
          </HeroIntro>
        </div>

        <div className="order-1 lg:order-2 lg:text-right">
          <HeroIntro variant="copy">
            <p className="text-xs uppercase tracking-[0.2em] text-digital-lime">
              Digital creative agency
            </p>
          </HeroIntro>

          <h1 className="heading-editorial hero-title mt-5 text-4xl sm:text-6xl xl:text-7xl">
            <HeroWords>Kreatifitas bikin brand kamu</HeroWords>{" "}
            <HeroWords start={4} className="text-digital-lime">
              dinikmati dingat
            </HeroWords>
            <span className="mt-3 block text-xl sm:text-3xl font-semibold text-foreground/80">
              <HeroWords start={6}>{"\u201Cdan gak cuman lewat\u201D"}</HeroWords>
            </span>
          </h1>

          <HeroIntro variant="copy" delay={700}>
            <p className="mt-6 max-w-[48ch] text-pretty text-base leading-7 text-foreground/85 sm:text-lg sm:leading-8 lg:ml-auto">
              Handle bareng kami buat branding, promosi konten sampai ke iklan nya, biar kamu fokus Suksesin usahanya.
            </p>
          </HeroIntro>

          <HeroIntro variant="copy" delay={820}>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:justify-end">
              <PillButton href={whatsappUrl()} external>
                Konsultasi Gratis
              </PillButton>
              <Link
                href="/portofolio"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-foreground transition-opacity hover:opacity-70"
              >
                Lihat Portofolio
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </HeroIntro>
        </div>
      </div>
    </section>
  );
}
