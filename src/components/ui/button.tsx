"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-zinc-950 text-white shadow-sm hover:bg-zinc-800 hover:shadow-md border border-zinc-900/10",
        secondary:
          "bg-zinc-100 text-zinc-900 hover:bg-zinc-200/80 border border-zinc-200/80",
        outline:
          "border border-zinc-300/80 bg-white text-zinc-900 hover:bg-zinc-50 hover:border-zinc-400 shadow-2xs",
        ghost:
          "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900",
        glass:
          "bg-white/70 backdrop-blur-md text-zinc-900 border border-zinc-200/80 shadow-xs hover:bg-white hover:border-zinc-300",
        danger:
          "bg-rose-600 text-white hover:bg-rose-700 shadow-xs",
      },
      size: {
        sm: "h-8 px-3.5 text-xs rounded-full gap-1.5",
        md: "h-10 px-5 text-sm rounded-full gap-2",
        lg: "h-12 px-7 text-base rounded-full gap-2.5",
        icon: "h-10 w-10 rounded-full p-0 flex items-center justify-center",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current shrink-0" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
