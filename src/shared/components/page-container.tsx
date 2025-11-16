import { cn } from "@design-system/helpers/cn";
import type { ComponentProps } from "react";

export function PageContainer({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div {...props} className={cn("min-h-screen p-8", className)}>
      <div className="container mx-auto flex flex-col gap-10">{children}</div>
    </div>
  );
}
