import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { PillButton } from "@/components/ui/pill-button";
import { Logo } from "@/components/layout/logo";
import { site, whatsappUrl } from "@/data/site";

const footerGroups = [
  {
    title: "Jelajahi",
    links: [
      { label: "Layanan", href: "/layanan" },
      { label: "Paket", href: "/paket" },
      { label: "Portofolio", href: "/portofolio" },
    ],
  },
  {
    title: "Tentang",
    links: [
      { label: "Cerita kami", href: "/tentang" },
      // Blog disembunyikan sementara: { label: "Blog & tips", href: "/blog" },
      { label: "Tanya jawab", href: "/faq" },
    ],
  },
] as const;

const socials = [
  { label: "Instagram", href: site.social.instagram },
  { label: "TikTok", href: site.social.tiktok },
  { label: "Facebook", href: site.social.facebook },
] as const;

const marqueeItems = [
  "ARCREATIVE",
  "Digital creative agency",
  "Small shapes, big impact",
];

function MarqueeCopy() {
  return (
    <div className="flex shrink-0 items-center">
      {marqueeItems.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="text-outline px-6 text-4xl font-extrabold uppercase leading-none tracking-tight sm:px-8 sm:text-7xl">
            {item}
          </span>
          <span className="size-3 shrink-0 rounded-full bg-digital-lime" />
        </span>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-soft-cream p-3 md:p-5">
      <div className="relative isolate overflow-hidden rounded-3xl bg-background">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
          style={{
            backgroundColor: "var(--foreground)",
            maskImage: "url('/images/doodle-brand.svg?v=4')",
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "cover",
            WebkitMaskImage: "url('/images/doodle-brand.svg?v=4')",
            WebkitMaskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "cover",
          }}
        />

        <div aria-hidden className="overflow-hidden border-b border-line py-4 md:py-6">
          <div className="marquee-track">
            <MarqueeCopy />
            <MarqueeCopy />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-6 pt-10 md:pb-8 md:pt-24">
          <Reveal>
            <div className="text-center">
              <h2 className="heading-editorial mx-auto max-w-4xl text-4xl sm:text-6xl xl:text-7xl">
                Let&apos;s bring ideas to life
              </h2>
              <div className="mt-8 flex justify-center">
                <PillButton href={whatsappUrl()} external>
                  Hubungi kami
                </PillButton>
              </div>
            </div>
          </Reveal>

          <div className="m-reveal mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-16 sm:grid-cols-2 sm:gap-10 sm:pt-12 lg:grid-cols-5">
            <div className="col-span-2">
              <Link href="/" className="inline-flex items-center">
                <Logo />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
                {site.description}
              </p>
            </div>

            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-semibold uppercase tracking-tight text-foreground/85 transition-colors hover:text-digital-lime"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
                Hubungi
              </h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-tight text-foreground/85 transition-colors hover:text-digital-lime"
                  >
                    WhatsApp <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                </li>
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold uppercase tracking-tight text-foreground/85 transition-colors hover:text-digital-lime"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Â© {site.name}. Digital Creative Agency.</p>
            <p>{site.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
