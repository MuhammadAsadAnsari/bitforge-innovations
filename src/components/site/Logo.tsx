import { cn } from "@/lib/utils";

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span className="inline-flex items-center">
      <img
        src="/logo.png"
        alt="BitForge Innovations"
        width={593}
        height={443}
        className={cn(
          "h-10 w-auto object-contain transition-opacity duration-200",
          inverted && "brightness-0 invert",
          className,
        )}
      />
    </span>
  );
}
