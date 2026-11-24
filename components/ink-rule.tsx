import { cn } from "@/lib/utils";

export function InkRule({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 8"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-[7px] w-full text-foreground/80", className)}
    >
      <path
        d="M1 4.2 C 48 2.4, 92 6.1, 154 3.8 S 268 1.8, 352 4.6 500 2.6 639 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}
