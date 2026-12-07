"use client";

import { useMounted } from "@/lib/use-mounted";
import { motion, useReducedMotion } from "framer-motion";

export function HeroVisual() {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const animate = mounted && !reduce;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Atmospheric plane */}
      <div className="absolute inset-0 bg-[linear-gradient(165deg,#edf2f8_0%,#e4ebf4_38%,#f6f8fb_72%,#dfe7f1_100%)]" />
      <div className="absolute inset-0 bg-hero-glow" />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(18,32,51,0.08) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(180deg, #000 0%, transparent 70%)",
        }}
      />

      {/* Distant skyline */}
      <svg
        className="absolute inset-x-0 bottom-[28%] h-[28%] w-full text-[#c5d0de]"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0 180h80v-40h40v-50h36v50h50V70h44v40h30V40h60v80h40V90h70v50h36V60h80v70h50V30h48v90h40V80h70v50h40v-30h56v70H0z"
          opacity="0.55"
        />
        <path
          fill="#aebaca"
          d="M0 190h120v-28h50v-36h40v36h60V95h55v40h35V78h70v55h45V110h80v40h40V88h75v50h48V70h52v70h60V100h70v50h55v-25h60v55H0z"
          opacity="0.7"
        />
      </svg>

      {/* Horizon haze */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#cad5e4] via-[#d9e2ee]/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-[22%] h-px bg-gradient-to-r from-transparent via-[#8fa0b6] to-transparent opacity-80" />

      {/* Road lanes */}
      <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-b from-[#9aabbf] to-[#7f91a8]" />
      <div
        className={`absolute inset-x-0 bottom-[11%] h-[3px] opacity-90 ${animate ? "animate-road" : ""}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #fff 0 34px, transparent 34px 68px)",
          backgroundSize: "140px 3px",
          backgroundRepeat: "repeat-x",
        }}
      />
      <div className="absolute inset-x-0 bottom-[6%] h-px bg-white/35" />
      <div className="absolute inset-x-0 bottom-[17%] h-px bg-white/25" />

      {/* Floating document ghost on right */}
      <motion.div
        className="absolute right-[6%] top-[22%] hidden w-[280px] rotate-[-4deg] rounded-[22px] border border-white/70 bg-white/75 p-4 shadow-lift backdrop-blur-md lg:block"
        animate={animate ? { y: [0, -10, 0] } : undefined}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-16 rounded-full bg-accent" />
          <div className="rounded-full bg-[#122033] px-2 py-0.5 text-[10px] font-bold text-white">
            LR-24081
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 rounded-full bg-[#d7e0ec]" />
          <div className="h-2 w-4/5 rounded-full bg-[#e3eaf3]" />
          <div className="h-2 w-3/5 rounded-full bg-[#edf2f8]" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#f4f7fb] p-2 text-[10px] font-bold text-[#405168]">
            Mumbai → Pune
          </div>
          <div className="rounded-xl bg-[#ffe8ec] p-2 text-[10px] font-bold text-accent">
            ₹18,400
          </div>
        </div>
      </motion.div>

      {/* Pulse pin */}
      <div className="absolute right-[28%] top-[48%] hidden lg:block">
        <span className="relative grid h-4 w-4 place-items-center">
          <span className="absolute inset-0 rounded-full bg-accent/40 animate-pulse-ring" />
          <span className="relative h-3 w-3 rounded-full bg-accent shadow-glow" />
        </span>
      </div>

      {/* Truck */}
      {animate ? (
        <motion.div
          className="absolute bottom-[8%] left-0"
          animate={{ x: ["-18%", "118%"] }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        >
          <TruckSvg />
        </motion.div>
      ) : (
        <div className="absolute bottom-[8%] left-[10%]">
          <TruckSvg />
        </div>
      )}

      {/* Edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(233,238,245,0.72)_100%)]" />
      <div className="surface-noise absolute inset-0" />
    </div>
  );
}

function TruckSvg() {
  return (
    <svg viewBox="0 0 148 56" width="148" height="56" fill="none" className="drop-shadow-xl">
      <rect x="6" y="20" width="72" height="24" rx="4" fill="#122033" />
      <rect x="78" y="12" width="46" height="32" rx="4" fill="#e11d38" />
      <rect x="88" y="17" width="22" height="12" rx="2" fill="#f4f7fb" opacity="0.92" />
      <rect x="18" y="26" width="18" height="8" rx="1.5" fill="#2a4060" />
      <circle cx="28" cy="46" r="8" fill="#0d1726" />
      <circle cx="28" cy="46" r="3.5" fill="#c5d0de" />
      <circle cx="98" cy="46" r="8" fill="#0d1726" />
      <circle cx="98" cy="46" r="3.5" fill="#c5d0de" />
      <circle cx="118" cy="46" r="8" fill="#0d1726" />
      <circle cx="118" cy="46" r="3.5" fill="#c5d0de" />
    </svg>
  );
}
