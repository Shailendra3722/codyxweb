import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  badgePing?: boolean;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  titleAs?: "h1" | "h2" | "h3";
}

export function SectionHeader({
  badge,
  badgePing = false,
  title,
  description,
  align = "center",
  titleAs = "h2",
  className,
  children,
  ...props
}: SectionHeaderProps) {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  const HeadingTag = titleAs;

  return (
    <div
      className={cn(
        "flex flex-col max-w-3xl mb-12 md:mb-16",
        alignStyles[align],
        className
      )}
      {...props}
    >
      {badge && (
        <Badge variant="accent" ping={badgePing} className="mb-4">
          {badge}
        </Badge>
      )}

      <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15]">
        {title}
      </HeadingTag>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed font-normal">
          {description}
        </p>
      )}

      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
