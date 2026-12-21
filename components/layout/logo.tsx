import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/brand.svg"
        alt=""
        width={36}
        height={29}
        unoptimized
        preload
        className="h-7 w-auto"
      />
      <span className="brand-wordmark hidden text-lg font-semibold leading-none tracking-[0.07em] text-foreground sm:block">
        ARCREATIVE
      </span>
    </span>
  );
}
