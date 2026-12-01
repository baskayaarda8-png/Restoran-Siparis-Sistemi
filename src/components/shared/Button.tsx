import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      icon,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "relative overflow-hidden bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] border border-orange-400/30 font-bold",
      gold:
        "relative overflow-hidden bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-neutral-950 shadow-md shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] border border-amber-300 font-extrabold",
      secondary:
        "bg-neutral-900 text-white hover:bg-neutral-800 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] border border-neutral-700/80 shadow-sm shadow-neutral-900/10 font-bold",
      outline:
        "bg-white/90 backdrop-blur-sm border border-neutral-200/90 text-neutral-800 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/60 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] shadow-xs font-semibold",
      ghost:
        "bg-transparent text-neutral-700 hover:bg-orange-100/60 hover:text-orange-600 active:scale-[0.98] font-semibold",
      danger:
        "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md shadow-red-500/20 hover:bg-red-700 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] font-bold",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs rounded-xl gap-1.5 tracking-wide",
      md: "h-11 px-5 text-sm rounded-2xl gap-2 tracking-wide",
      lg: "h-13 px-7 text-base rounded-2xl gap-2.5 tracking-wide",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>İşleniyor...</span>
          </>
        ) : (
          <>
            {icon && <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">{icon}</span>}
            <span className="relative z-10">{children}</span>
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
