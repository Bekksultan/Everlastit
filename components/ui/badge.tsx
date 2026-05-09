import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-cyan-400/25 bg-cyan-400/[0.06] text-cyan-300",
        secondary:
          "border-white/10 bg-white/[0.04] text-white/70",
        glow:
          "border-cyan-400/30 bg-cyan-400/[0.08] text-cyan-200 shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)]",
        outline: "border-white/15 text-white/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
