"use client";

import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

const RouteMotionContext = createContext(false);
let lastClientPathname: string | null = null;
let hasClientNavigated = false;

export function RouteMotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hasNavigated =
    hasClientNavigated ||
    (lastClientPathname !== null && pathname !== lastClientPathname);

  useEffect(() => {
    if (lastClientPathname !== null && pathname !== lastClientPathname) {
      hasClientNavigated = true;
    }

    lastClientPathname = pathname;
  }, [pathname]);

  return (
    <RouteMotionContext.Provider value={hasNavigated}>
      {children}
    </RouteMotionContext.Provider>
  );
}

/**
 * Satu baris judul hero: naik dari balik masking, berurutan per baris.
 * Animasi hanya jalan saat load pertama (bukan saat pindah halaman).
 */
export function HeroLine({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const hasNavigated = useContext(RouteMotionContext);

  return (
    <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
      <span
        className={!hasNavigated ? "hero-line block" : "block"}
        style={
          !hasNavigated
            ? ({ "--line-delay": `${index * 140}ms` } as CSSProperties)
            : undefined
        }
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Judul hero yang naik kata demi kata dari balik masking, berurutan dari kiri
 * ke kanan lalu ke baris berikutnya. Tetap rapi di lebar layar berapa pun,
 * karena tidak bergantung pada kata yang jatuh di baris mana.
 * `start` = jumlah kata sebelum blok ini, agar jeda berlanjut berurutan.
 */
export function HeroWords({
  children,
  start = 0,
  className,
}: {
  children: string;
  start?: number;
  className?: string;
}) {
  const hasNavigated = useContext(RouteMotionContext);
  const words = children.split(" ").filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 && " "}
          <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
            <span
              className={!hasNavigated ? "hero-word inline-block" : "inline-block"}
              style={
                !hasNavigated
                  ? ({
                      "--word-delay": `${180 + (start + i) * 50}ms`,
                    } as CSSProperties)
                  : undefined
              }
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function HeroIntro({
  children,
  variant,
  delay = 0,
}: {
  children: ReactNode;
  variant: "copy" | "title" | "visual";
  /** Jeda tambahan dalam milidetik, untuk efek muncul bertahap. */
  delay?: number;
}) {
  const hasNavigated = useContext(RouteMotionContext);

  return (
    <div
      className={!hasNavigated ? `hero-intro-${variant}` : undefined}
      style={
        !hasNavigated && delay
          ? ({ "--intro-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
