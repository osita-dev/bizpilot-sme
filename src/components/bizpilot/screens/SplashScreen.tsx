import { useEffect } from "react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";

export function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 2000);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <ScreenFrame className="items-center justify-center bg-white text-center">
      <div className="space-y-5">
        <Logo />
        <p className="text-base font-medium text-[#6B7280]">Your money, all in one place</p>
        <div className="mx-auto h-1.5 w-28 overflow-hidden rounded-full bg-[#E8F5EE]">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-[#0A6E3F]" />
        </div>
      </div>
    </ScreenFrame>
  );
}
