import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:bg-zinc-200/60",
        outline:
          "border border-zinc-250 bg-white text-zinc-800 hover:border-zinc-400",
        dark:
          "bg-zinc-950 text-white border border-zinc-900",
        status:
          "bg-emerald-50 text-emerald-800 border border-emerald-200/80",
        accent:
          "bg-zinc-900/5 text-zinc-900 border border-zinc-900/10 font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  ping?: boolean;
}

function Badge({ className, variant, ping = false, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {ping && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}

export { Badge, badgeVariants };
