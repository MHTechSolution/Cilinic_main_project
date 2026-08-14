import { Pill } from "lucide-react";
import { cn } from "@/lib/utils";

export function MedicineImage({
  src,
  alt,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 text-primary",
          className,
        )}
      >
        <Pill className="h-1/2 w-1/2 opacity-60" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={cn("rounded-lg object-cover", className)}
      loading="lazy"
    />
  );
}
