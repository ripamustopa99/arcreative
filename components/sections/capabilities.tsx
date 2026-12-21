import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { capabilities } from "@/data/capabilities";

export function Capabilities() {
  return (
    <section
      id="kapabilitas"
      aria-labelledby="capabilities-title"
      className="border-b border-line bg-background py-14 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div
            aria-hidden
            className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface md:aspect-[4/5]"
          >
            <span className="text-outline absolute -bottom-4 -left-2 text-[6rem] font-extrabold leading-none md:-bottom-8 md:text-[11rem]">
              0{capabilities.length}
            </span>
            <Image
              src="/brand.svg"
              alt=""
              width={249}
              height={200}
              unoptimized
              className="relative h-1/2 w-auto md:h-1/3"
            />
          </div>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal>
            <h2
              id="capabilities-title"
              className="heading-editorial text-4xl sm:text-6xl xl:text-7xl"
            >
              Capabilities
            </h2>
          </Reveal>

          <ul className="mt-6 border-b border-line md:mt-10">
            {capabilities.map((item, index) => (
              <li key={item.number}>
                <Reveal delay={index * 0.08}>
                  <div className="group grid grid-cols-[2rem_1fr] gap-x-3 gap-y-1 border-t border-line py-4 md:grid-cols-[4rem_1fr_1.1fr] md:gap-x-4 md:py-6">
                    <span className="text-xs tabular-nums text-muted">
                      {item.number}
                    </span>
                    <h3 className="text-lg font-bold uppercase tracking-tight transition-colors group-hover:text-digital-lime md:text-xl">
                      {item.title}
                    </h3>
                    <p className="col-start-2 text-sm leading-6 text-muted md:col-start-3">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
