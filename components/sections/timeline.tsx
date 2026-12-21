import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { timeline } from "@/data/timeline";

export function Timeline() {
  return (
    <section
      id="perjalanan"
      aria-labelledby="timeline-title"
      className="mx-auto max-w-7xl px-6 py-16 md:py-32"
    >
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-digital-lime">
            Perjalanan kami
          </p>
          <h2
            id="timeline-title"
            className="heading-editorial mt-4 max-w-3xl text-4xl sm:text-6xl xl:text-7xl"
          >
            Built through experience
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-[40ch] text-sm leading-6 text-muted">
            Tiap tahun menambah satu pelajaran baru tentang cara membuat karya
            digital yang jelas dan bermanfaat.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-20">
        {timeline.map((item, index) => {
          const light = index === 1;
          return (
            <Reveal key={item.year} delay={index * 0.07}>
              <article
                className={cn(
                  "relative flex h-full min-h-52 flex-col justify-end overflow-hidden rounded-3xl border p-6 sm:min-h-64 sm:p-9",
                  index % 2 === 1 && "sm:mt-10",
                  light
                    ? "border-transparent bg-soft-cream text-deep-brown"
                    : "border-line bg-surface",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute right-5 top-3 text-[7rem] font-extrabold leading-none sm:text-[9rem]",
                    light
                      ? "text-transparent [-webkit-text-stroke:1px_rgba(11,31,68,0.35)]"
                      : "text-outline",
                  )}
                >
                  {item.year}
                </span>
                <h3 className="heading-editorial relative text-2xl sm:text-3xl">
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "relative mt-3 max-w-[42ch] text-sm leading-6",
                    light ? "text-deep-brown/75" : "text-muted",
                  )}
                >
                  {item.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
