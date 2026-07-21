import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark" | "gold";
}

export function GlassCard({ variant = "light", className, children, ...props }: GlassCardProps) {
  const variants = {
    light: "glass-light",
    dark: "glass-dark",
    gold: "glass-gold",
  };
  return (
    <div className={cn(variants[variant], "rounded-lg", className)} {...props}>
      {children}
    </div>
  );
}
