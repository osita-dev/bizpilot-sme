import type { ReactNode } from "react";
import { Bot, Home, User, WalletCards } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AppScreen } from "@/lib/bizpilotTypes";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "transactions", label: "Transactions", icon: WalletCards },
  { id: "assistant", label: "Ask BizPilot", icon: Bot },
  { id: "profile", label: "Profile", icon: User },
] satisfies { id: AppScreen; label: string; icon: typeof Home }[];

export function DashboardLayout({
  active,
  children,
  onNavigate,
}: {
  active: AppScreen;
  children: ReactNode;
  onNavigate: (screen: AppScreen) => void;
}) {
  return (
    <section className="min-h-screen bg-[#F8FAF9]">
      <div className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:px-10">
        {children}
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t bg-white px-2 py-2 shadow-[0_-8px_24px_rgba(0,0,0,0.04)] lg:left-1/2 lg:max-w-7xl lg:-translate-x-1/2 lg:rounded-t-md">
        <div className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;

            return (
              <button
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-1 rounded-md text-[11px] font-semibold text-[#6B7280]",
                  isActive && "bg-[#E8F5EE] text-[#0A6E3F]",
                )}
                key={item.id}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon className="size-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </section>
  );
}