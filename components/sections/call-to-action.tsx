import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { SectionBg } from "@/components/ui/section-bg";
import { sectionBackgrounds } from "@/data/backgrounds";
import { site, whatsappUrl } from "@/data/site";

export function CallToAction() {
  return (
    <section
      id="kontak"
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden border-t border-line py-16 md:py-32"
    >
      <SectionBg
        src={sectionBackgrounds.cta}
        position="75% center"
        overlayClassName="bg-background/85"
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-digital-lime">
              Langkah pertama tidak harus besar
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="cta-title"
              className="heading-editorial mt-5 text-4xl sm:text-7xl xl:text-8xl"
            >
              Let&apos;s create something
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-[44ch] text-sm leading-7 text-muted sm:text-base">
              Mulai dari percakapan ringan tentang ide, kebutuhan, dan tujuan
              Anda. Kami bantu merancang solusi digital sebelum Anda menentukan
              langkah.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-sm text-foreground/85 transition-colors hover:text-digital-lime"
            >
              <span className="flex size-10 items-center justify-center rounded-full border border-line">
                <MessageCircle className="size-4" aria-hidden />
              </span>
              <span>
                Chat langsung
                <span className="block text-xs text-muted">{site.email}</span>
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
