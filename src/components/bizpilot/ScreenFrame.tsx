import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function ScreenFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-10",
        className,
      )}
    >
      {children}
    </section>
  );
}