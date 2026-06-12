import { useState } from "react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function PhoneScreen({ onNext }: { onNext: () => void }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = () => {
    setLoading(true);
    window.setTimeout(onNext, 1500);
  };

  return (
    <ScreenFrame className="bg-white">
      <Logo compact />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center space-y-7">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Enter your phone number</h1>
          <p className="text-sm leading-6 text-[#6B7280]">We will send a verification code to keep your business account secure.</p>
        </div>
        <div className="space-y-3">
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#6B7280]">Phone number</label>
          <div className="flex h-14 items-center rounded-md border border-[#D1D5DB] bg-white px-3 focus-within:ring-2 focus-within:ring-[#0A6E3F]/20">
            <span className="mr-2 text-lg" aria-hidden="true">
              🇳🇬
            </span>
            <span className="border-r border-[#D1D5DB] pr-3 font-semibold">+234</span>
            <Input
              className="h-12 border-0 text-base shadow-none focus-visible:ring-0"
              inputMode="numeric"
              maxLength={10}
              onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))}
              placeholder="801 234 5678"
              value={phone}
            />
          </div>
        </div>
      </div>
      <Button className="h-12 w-full bg-[#0A6E3F] text-base hover:bg-[#095b35]" disabled={phone.length < 7 || loading} onClick={sendOtp}>
        {loading ? "Sending OTP..." : "Send OTP"}
      </Button>
    </ScreenFrame>
  );
}
