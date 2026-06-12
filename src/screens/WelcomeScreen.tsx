import { ArrowRight, WalletCards } from "lucide-react";

import { Button } from "@/components/ui/button";

type WelcomeScreenProps = {
  onGetStarted: () => void;
};

export const WelcomeScreen = ({ onGetStarted }: WelcomeScreenProps) => (
  <section className="flex flex-1 flex-col justify-center gap-8">
    <div className="space-y-4">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E8F5EE] text-[#0A6E3F]">
        <WalletCards size={28} />
      </div>
      <h1 className="text-4xl font-bold leading-tight">See your real profit. Across every account.</h1>
      <p className="text-base leading-7 text-[#6B7280]">
        Connect your banks and wallets. BizPilot shows you what you actually made.
      </p>
    </div>
    <Button className="h-12 bg-[#0A6E3F] text-base hover:bg-[#075b34]" onClick={onGetStarted}>
      Get started
      <ArrowRight />
    </Button>
  </section>
);
