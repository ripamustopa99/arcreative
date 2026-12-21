import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PillButton } from "@/components/ui/pill-button";
import { serviceHighlights } from "@/data/home";

export function ServicesOverview() {
  return (
    <section
      id="layanan"
      aria-labelledby="services-title"
      className="bg-soft-cream text-deep-brown"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
              <span aria-hidden className="size-2 rounded-full bg-digital-lime" />
              Yang bisa kami bantu
            </p>
            <h2
              id="services-title"
              className="heading-editorial mt-4 max-w-4xl text-4xl sm:text-6xl xl:text-7xl"
            >
              Semua yang dibutuhkan untuk mulai dikenal.
            </h2>
          </div>
          <PillButton href="/layanan" variant="dark">
            Lihat semua layanan
          </PillButton>
        </div>

        <div className="mt-10 border-t border-deep-brown/15 md:mt-20">
          {serviceHighlights.map((service, index) => (
            <Reveal key={service.number} delay={index * 0.06}>
              <article className="group grid items-center gap-x-8 gap-y-3 border-b border-deep-brown/15 py-6 transition-colors hover:bg-deep-brown/[0.04] md:grid-cols-[4rem_1.3fr_1fr_auto] md:gap-y-4 md:px-4 md:py-10">
                <span className="text-4xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgba(11,31,68,0.35)] md:text-5xl">
                  {service.number}
                </span>
                <div>
                  <h3 className="heading-editorial text-3xl sm:text-4xl xl:text-5xl">
                    {service.title}
                  </h3>
                  <span className="mt-4 inline-block rounded-full border border-deep-brown/20 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-deep-brown/65">
                    {service.tag}
                  </span>
                </div>
                <p className="max-w-[44ch] text-sm leading-6 text-deep-brown/70 sm:text-base sm:leading-7">
                  {service.description}
                </p>
                <span
                  aria-hidden
                  className="hidden size-12 items-center justify-center rounded-full border border-deep-brown/20 text-deep-brown transition-colors group-hover:border-digital-lime group-hover:bg-digital-lime group-hover:text-deep-brown md:flex"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
