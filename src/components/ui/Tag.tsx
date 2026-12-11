import { cn } from "@/lib/utils";

interface TagProps {
  label: string;
  className?: string;
  variant?: "default" | "accent" | "dark";
}

export default function Tag({ label, className, variant = "default" }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-[11px] font-medium tracking-widest uppercase border rounded-sm",
        variant === "default" && "bg-cream-200 border-cream-400 text-brown-600",
        variant === "accent" && "bg-gold-600/10 border-gold-600/30 text-gold-600",
        variant === "dark" && "bg-brown-900 border-brown-900 text-cream-100",
        className
      )}
    >
      {label}
    </span>
  );
}
