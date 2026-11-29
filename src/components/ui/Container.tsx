import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

const widths = {
  narrow: "max-w-(--container-narrow)",
  default: "max-w-(--container-default)",
  wide: "max-w-(--container-wide)",
  full: "max-w-none",
} as const;

type ContainerProps<T extends ElementType> = {
  as?: T;
  width?: keyof typeof widths;
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({
  as,
  width = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Tag = as ?? "div";
  return <Tag className={cn("mx-auto w-full px-4 sm:px-6 lg:px-10", widths[width], className)} {...props} />;
}
