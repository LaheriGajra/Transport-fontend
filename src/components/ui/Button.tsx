"use client";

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
    "bg-[#122033] text-white shadow-soft hover:brightness-110 border border-transparent",
  accent:
    "bg-accent text-white shadow-glow hover:bg-accent-dark border border-transparent",
  outline:
    "bg-panel/90 text-ink border border-line shadow-inset hover:border-[#122033]/25 hover:bg-panel",
  ghost: "bg-transparent text-ink hover:bg-panel-soft border border-transparent",
  quiet:
    "bg-white/75 text-[#122033] border border-white/80 shadow-soft backdrop-blur-md hover:bg-white",
};

const sizes = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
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
        "inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight transition-[filter,background-color,border-color] duration-200 disabled:opacity-50",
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
