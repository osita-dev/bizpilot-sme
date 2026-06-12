import { WalletCards } from "lucide-react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";
import { Button } from "@/components/ui/button";

export function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <ScreenFrame className="justify-between bg-white">
      <Logo compact />
      <div className="mx-auto flex max-w-md flex-1 flex-col justify-center space-y-6 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E8F5EE] text-[#0A6E3F]">
          <WalletCards className="size-9" />
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl font-bold leading-tight text-[#1A1A1A] sm:text-5xl lg:text-4xl">
            See your real profit. Across every account.
          </h1>
          <p className="text-base leading-7 text-[#6B7280]">
            Connect your banks and wallets. BizPilot shows you what you actually made.
          </p>
        </div>
      </div>
      <Button className="h-12 w-full bg-[#0A6E3F] text-base hover:bg-[#095b35]" onClick={onNext}>
        Get started
      </Button>
    </ScreenFrame>
  );
}
