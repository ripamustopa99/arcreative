import Image from "next/image";
import { cn } from "@/lib/utils";

/** Lencana teks melingkar yang berputar pelan, dengan simbol brand di tengah. */
export function RotatingBadge({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative size-28", className)}>
      <svg
        viewBox="0 0 120 120"
        className="size-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id="badge-circle"
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="1"
        >
          <textPath
            href="#badge-circle"
            textLength="285"
            lengthAdjust="spacing"
          >
            ARCREATIVE â€¢ DIGITAL CREATIVE AGENCY â€¢
          </textPath>
        </text>
      </svg>
      <Image
        src="/brand.svg"
        alt=""
        width={30}
        height={24}
        unoptimized
        className="absolute left-1/2 top-1/2 h-6 w-auto -translate-x-1/2 -translate-y-1/2"
      />
    </div>
  );
}
