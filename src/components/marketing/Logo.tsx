import Link from "@/components/ui/Link";
import { Truck } from "lucide-react";
import { cn } from "@/lib/cn";

export function Logo({
  href = "/",
  className,
  markOnly = false,
}: {
  href?: string;
  className?: string;
  markOnly?: boolean;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-gradient-to-br from-[#6f9c7d] to-[#326447] text-white shadow-glow">
        <Truck size={18} strokeWidth={2.2} />
      </span>
      {!markOnly && (
        <span className="font-display text-[17px] font-extrabold tracking-tight text-navy">
          TRANS<span className="text-accent">WEB</span>
        </span>
      )}
    </Link>
  );
}
