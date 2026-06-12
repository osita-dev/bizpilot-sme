import { useRef, useState, type KeyboardEvent } from "react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OtpScreen({ onNext }: { onNext: () => void }) {
  const [otp, setOtp] = useState("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const inputs = Array.from({ length: 6 }, (_, index) => otp[index] ?? "");

  const updateDigit = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = inputs.map((current, currentIndex) => (currentIndex === index ? digit : current)).join("");
    setOtp(nextOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key === "Backspace" && !inputs[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <ScreenFrame className="bg-white">
      <Logo compact />
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center space-y-7">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Verify OTP</h1>
          <p className="text-sm leading-6 text-[#6B7280]">Enter the 6-digit code sent to your phone.</p>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {inputs.map((digit, index) => (
            <Input
              aria-label={`OTP digit ${index + 1}`}
              className="aspect-square h-auto border-[#D1D5DB] p-0 text-center text-xl font-bold shadow-none focus-visible:ring-[#0A6E3F]"
              inputMode="numeric"
              key={`otp-${index}`}
              maxLength={1}
              onChange={(event) => updateDigit(event.target.value, index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              ref={(node) => {
                inputRefs.current[index] = node;
              }}
              value={digit}
            />
          ))}
        </div>
        <button className="self-start text-sm font-semibold text-[#0A6E3F]" type="button">
          Resend OTP
        </button>
      </div>
      <Button className="h-12 w-full bg-[#0A6E3F] text-base hover:bg-[#095b35]" disabled={otp.length !== 6} onClick={onNext}>
        Verify
      </Button>
    </ScreenFrame>
  );
}
