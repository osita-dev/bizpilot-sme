import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type OtpVerificationScreenProps = {
  otp: string;
  onOtpChange: (otp: string) => void;
  onVerify: () => void;
};

export const OtpVerificationScreen = ({
  otp,
  onOtpChange,
  onVerify,
}: OtpVerificationScreenProps) => (
  <section className="flex flex-1 flex-col justify-center gap-7">
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Verify your number</h1>
      <p className="text-[#6B7280]">Enter any 6 digits to continue.</p>
    </div>
    <Input
      className="sr-only"
      autoFocus
      maxLength={6}
      inputMode="numeric"
      value={otp}
      onChange={(event) => onOtpChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
    />
    <button
      className="grid grid-cols-6 gap-2"
      onClick={() => document.querySelector<HTMLInputElement>("input.sr-only")?.focus()}
      type="button"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <span key={index} className="grid h-14 place-items-center rounded-xl border bg-white text-xl font-bold">
          {otp[index] ?? ""}
        </span>
      ))}
    </button>
    <Button className="h-12 bg-[#0A6E3F] text-base hover:bg-[#075b34]" disabled={otp.length !== 6} onClick={onVerify}>
      Verify
    </Button>
    <button className="text-sm font-semibold text-[#0A6E3F]" type="button">
      Resend OTP
    </button>
  </section>
);
