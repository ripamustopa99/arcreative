import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "lime" | "cream" | "dark";

const pillClass: Record<Variant, string> = {
  lime: "bg-digital-lime text-background",
  cream: "bg-soft-cream text-deep-brown",
  dark: "bg-deep-brown text-soft-cream",
};

const ringClass: Record<Variant, string> = {
  lime: "border-digital-lime text-digital-lime group-hover:bg-digital-lime group-hover:text-background",
  cream:
    "border-soft-cream text-soft-cream group-hover:bg-soft-cream group-hover:text-deep-brown",
  dark: "border-deep-brown text-deep-brown group-hover:bg-deep-brown group-hover:text-soft-cream",
};

type PillButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  external?: boolean;
  className?: string;
};

/** Tombol pill dengan panah lingkaran di kiri (gaya referensi). */
export function PillButton({
  href,
  children,
  variant = "lime",
  size = "md",
  external = false,
  className,
}: PillButtonProps) {
  const content = (
    <>
      <span
        aria-hidden
        className={cn(
          "inline-flex items-center justify-center rounded-full border transition-colors duration-300 max-[360px]:hidden",
          size === "sm" ? "size-8" : "size-10",
          ringClass[variant],
        )}
      >
        <ArrowRight className="size-4" />
      </span>
      <span
        className={cn(
          "whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.08em]",
          size === "sm" ? "px-4 py-2 text-[11px]" : "px-6 py-3 text-xs",
          pillClass[variant],
        )}
      >
        {children}
      </span>
    </>
  );
  const classes = cn("group inline-flex items-center gap-1.5", className);

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
