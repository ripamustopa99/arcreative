"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/utils";

const mainNavItems = [{ label: "Beranda", href: "/" }, ...site.nav];
const menuItems = [...mainNavItems, { label: "Kontak", href: "/kontak" }];

function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "navbar-enter fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-background/90 backdrop-blur-xl md:bg-background/70 md:backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="flex items-center whitespace-nowrap"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {mainNavItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative py-2 text-xs uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-digital-lime after:transition-transform after:duration-300 motion-reduce:after:transition-none",
                      active
                        ? "text-digital-lime after:scale-x-100"
                        : "text-muted after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/kontak"
            aria-current={pathname === "/kontak" ? "page" : undefined}
            className={cn(
              "relative hidden py-2 text-xs uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-digital-lime after:transition-transform after:duration-300 motion-reduce:after:transition-none sm:inline",
              pathname === "/kontak"
                ? "text-digital-lime after:scale-x-100"
                : "text-muted after:scale-x-0 hover:text-foreground hover:after:scale-x-100",
            )}
          >
            Kontak
          </Link>
          <PillButton href={whatsappUrl()} external size="sm">
            Konsultasi Gratis
          </PillButton>
          <button
            type="button"
            className="relative inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-on-accent/5 md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu
              aria-hidden
              className={cn(
                "absolute size-5 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
              )}
            />
            <X
              aria-hidden
              className={cn(
                "absolute size-5 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
                open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0",
              )}
            />
          </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "grid grid-rows-[0fr] overflow-hidden border-line opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden",
          open && "grid-rows-[1fr] border-t opacity-100",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 pb-5 pt-4">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                Jelajahi
              </span>
              <span className="h-px flex-1 bg-line" />
              <span className="text-[10px] tabular-nums text-muted">
                0{menuItems.length}
              </span>
            </div>
            <ul className="flex flex-col">
              {menuItems.map((item, index) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <li
                    key={item.href}
                    className="border-b border-line last:border-b-0"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      style={{
                        transitionDelay: `${open ? index * 35 : (menuItems.length - index - 1) * 20}ms`,
                      }}
                      className={cn(
                        "group flex items-center gap-4 py-3 transition-[opacity,transform,color] duration-300 ease-out motion-reduce:transition-none",
                        open
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-2 opacity-0",
                        active
                          ? "text-digital-lime"
                          : "text-muted hover:text-foreground",
                      )}
                      onClick={() => setOpen(false)}
                    >
                      <span className="w-5 text-[10px] tabular-nums text-muted">
                        0{index + 1}
                      </span>
                      <span className="flex-1 text-base font-medium tracking-wide">
                        {item.label}
                      </span>
                      {active ? (
                        <span
                          className="size-1.5 rounded-full bg-digital-lime"
                          aria-label="Halaman aktif"
                        />
                      ) : (
                        <ChevronRight
                          aria-hidden
                          className="size-4 -translate-x-1 opacity-40 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
