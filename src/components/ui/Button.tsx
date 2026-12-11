
import { cn } from "@/lib/cn";
import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type Props = HTMLMotionProps<"button"> & {
  variant?: "primary" | "accent" | "outline" | "ghost" | "quiet";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const variants = {
  primary:
    "bg-slate-900 text-white shadow-sm hover:bg-slate-800 border border-transparent",
  accent:
    "bg-accent text-white shadow-[0_5px_14px_rgba(37,99,235,.18)] hover:bg-accent-dark border border-transparent",
  outline:
    "bg-panel text-ink border border-line hover:border-blue-300 hover:bg-blue-50/60",
  ghost: "bg-transparent text-ink hover:bg-panel-soft border border-transparent",
  quiet:
    "bg-white/75 text-[#122033] border border-white/80 shadow-soft backdrop-blur-md hover:bg-white",
};

const sizes = {
  sm: "h-10 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm sm:text-[15px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Props) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight transition-[filter,background-color,border-color,transform] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
