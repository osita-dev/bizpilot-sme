import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";
import { Progress } from "@/components/ui/progress";
import { connectingTailSteps } from "@/lib/bizpilotConfig";

export function ConnectingScreen({ selected, onDone }: { selected: string[]; onDone: () => void }) {
  const [completed, setCompleted] = useState(0);
  const steps = useMemo(() => [...selected.flatMap((account) => [`Connecting to ${account}...`, "Syncing transactions..."]), ...connectingTailSteps], [selected]);

  useEffect(() => {
    if (completed >= steps.length) {
      const doneTimer = window.setTimeout(onDone, 600);
      return () => window.clearTimeout(doneTimer);
    }

    const timer = window.setTimeout(() => setCompleted((count) => count + 1), 600);
    return () => window.clearTimeout(timer);
  }, [completed, onDone, steps.length]);

  return (
    <ScreenFrame className="justify-center bg-white">
      <div className="mx-auto w-full max-w-md space-y-7">
        <div className="space-y-3 text-center">
          <Logo />
          <p className="text-sm text-[#6B7280]">Pulling your business money into one clean view.</p>
        </div>
        <Progress className="bg-[#E8F5EE] [&>div]:bg-[#0A6E3F]" value={(completed / steps.length) * 100} />
        <div className="space-y-3">
          {steps.slice(0, completed).map((step) => (
            <div className="flex items-center justify-between rounded-md bg-[#F9FAFB] px-4 py-3 text-sm font-medium" key={step}>
              <span>{step}</span>
              <Check className="size-5 text-[#16A34A]" />
            </div>
          ))}
        </div>
      </div>
    </ScreenFrame>
  );
}
