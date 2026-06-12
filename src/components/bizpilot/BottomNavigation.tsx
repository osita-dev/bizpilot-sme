import { Bot, Home, User, WalletCards } from "lucide-react";

import type { AppSection, NavItem } from "@/types/bizpilot";

const navItems: NavItem[] = [
  { section: "dashboard", label: "Dashboard", icon: Home },
  { section: "transactions", label: "Transactions", icon: WalletCards },
  { section: "ask", label: "Ask BizPilot", icon: Bot },
  { section: "profile", label: "Profile", icon: User },
];

type BottomNavigationProps = {
  activeSection: AppSection;
  onChange: (section: AppSection) => void;
};

export const BottomNavigation = ({ activeSection, onChange }: BottomNavigationProps) => (
  <nav className="fixed bottom-0 left-0 right-0 border-t bg-white md:sticky md:mt-auto">
    <div className="mx-auto grid max-w-6xl grid-cols-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.section;

        return (
          <button
            key={item.section}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              active ? "text-[#0A6E3F]" : "text-[#6B7280]"
            }`}
            onClick={() => onChange(item.section)}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  </nav>
);