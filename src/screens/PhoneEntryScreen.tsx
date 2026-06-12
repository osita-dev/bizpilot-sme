import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PhoneEntryScreenProps = {
  phone: string;
  loading: boolean;
  onPhoneChange: (phone: string) => void;
  onSendOtp: () => void;
};

export const PhoneEntryScreen = ({
  phone,
  loading,
  onPhoneChange,
  onSendOtp,
}: PhoneEntryScreenProps) => (
  <section className="flex flex-1 flex-col justify-center gap-7">
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Enter your phone number</h1>
      <p className="text-[#6B7280]">We will send a mock OTP to continue.</p>
    </div>
    <div className="flex overflow-hidden rounded-xl border bg-white">
      <div className="flex items-center gap-2 border-r px-4 font-semibold">
        <span>NG</span>
        <span>+234</span>
      </div>
      <Input
        className="h-14 border-0 text-base shadow-none focus-visible:ring-0"
        inputMode="numeric"
        placeholder="801 234 5678"
        value={phone}
        onChange={(event) => onPhoneChange(event.target.value)}
      />
    </div>
    <Button
      className="h-12 bg-[#0A6E3F] text-base hover:bg-[#075b34]"
      disabled={phone.length < 7 || loading}
      onClick={onSendOtp}
    >
      {loading && <Loader2 className="animate-spin" />}
      Send OTP
    </Button>
  </section>
);
