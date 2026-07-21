"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "luxury" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-medium uppercase tracking-[0.04em] rounded-lg transition-all duration-normal ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-400 focus-visible:outline-offset-2 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-champagne-500 text-ivory-50 shadow-gold hover:bg-champagne-600 hover:shadow-gold-lg hover:-translate-y-0.5",
  secondary:
    "bg-transparent border-[1.5px] border-champagne-500 text-champagne-700 hover:bg-ivory-200 hover:border-champagne-600",
  ghost: "bg-transparent text-warm-gray hover:bg-ivory-200 hover:text-soft-black",
  luxury:
    "bg-gradient-gold text-ivory-50 shadow-gold-lg hover:shadow-glow hover:-translate-y-0.5 btn-shimmer",
  dark: "bg-soft-black text-ivory-100 hover:bg-charcoal shadow-warm hover:shadow-warm-md hover:-translate-y-0.5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-sm",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", href, children, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);
    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }
    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
