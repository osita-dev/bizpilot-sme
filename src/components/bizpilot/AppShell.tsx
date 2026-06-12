import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#F8FAF9] text-[#1A1A1A]">
      <div className="min-h-screen w-full">
        {children}
      </div>
    </main>
  );
}