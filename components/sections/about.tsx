import Image from "next/image";
import { PillButton } from "@/components/ui/pill-button";
import { Reveal } from "@/components/ui/reveal";
import { aboutPoints } from "@/data/about";

/** Posisi grid tiap poin, bertingkat seperti referensi. */
const placement = [
  "md:col-span-5 md:col-start-8",
  "md:col-span-5 md:col-start-4",
  "md:col-span-4 md:col-start-8",
];

export function About() {
  return (
    <section
      id="tentang"
      aria-labelledby="about-title"
      className="bg-soft-cream py-14 text-deep-brown md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-12 md:gap-y-14">
          <Reveal className="md:col-span-6">
            <h2
              id="about-title"
              className="heading-editorial text-5xl sm:text-7xl xl:text-8xl"
            >
              About Us
            </h2>
          </Reveal>

          {aboutPoints.map((point, index) => (
            <div key={point.number} className="contents">
              {index === 2 && (
                <Reveal className="md:col-span-4 md:col-start-4">
                  <div
                    aria-hidden
                    className="flex aspect-[16/9] items-center justify-center rounded-3xl bg-deep-brown md:aspect-[4/3]"
                  >
                    <Image
                      src="/brand.svg"
                      alt=""
                      width={249}
                      height={200}
                      unoptimized
                      className="h-1/2 w-auto"
                    />
                  </div>
                </Reveal>
              )}
              <Reveal delay={index * 0.1} className={placement[index]}>
                <article>
                  <p className="text-[11px] tracking-[0.2em]">{point.number}</p>
                  <h3 className="mt-3 text-xl font-bold uppercase tracking-tight">
                    {point.title}
                  </h3>
                  <p className="mt-2 max-w-[38ch] text-sm leading-6 text-deep-brown/75">
                    {point.description}
                  </p>
                  {index === 2 && (
                    <div className="mt-6">
                      <PillButton href="/tentang" variant="dark">
                        Kenali Kami
                      </PillButton>
                    </div>
                  )}
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
