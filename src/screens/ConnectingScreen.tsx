import { Check, Loader2 } from "lucide-react";

import { Progress } from "@/components/ui/progress";

export type ConnectionStep = {
  id: string;
  label: string;
};

type ConnectingScreenProps = {
  steps: ConnectionStep[];
  completedStepIds: string[];
};

export const makeConnectionSteps = (accounts: string[]): ConnectionStep[] => [
  ...accounts.flatMap((account) => [
    { id: `${account}-connect`, label: `Connecting to ${account}...` },
    { id: `${account}-sync`, label: "Syncing transactions..." },
  ]),
  { id: "dedupe", label: "Cleaning duplicate transfers..." },
  { id: "dashboard", label: "Building your dashboard..." },
];

export const ConnectingScreen = ({ steps, completedStepIds }: ConnectingScreenProps) => (
  <section className="flex flex-1 flex-col justify-center gap-7">
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Building your dashboard</h1>
      <p className="text-[#6B7280]">BizPilot is cleaning transfers and syncing mock transactions.</p>
    </div>
    <Progress value={(completedStepIds.length / steps.length) * 100} className="h-3" />
    <div className="space-y-3">
      {steps.map((step) => {
        const done = completedStepIds.includes(step.id);
        return (
          <div key={step.id} className="flex items-center gap-3 rounded-xl bg-white p-3">
            <span
              className={`grid h-7 w-7 place-items-center rounded-full ${
                done ? "bg-[#0A6E3F] text-white" : "bg-[#E8F5EE] text-[#0A6E3F]"
              }`}
            >
              {done ? <Check size={16} /> : <Loader2 className="animate-spin" size={16} />}
            </span>
            <span className="text-sm font-medium">{step.label}</span>
          </div>
        );
      })}
    </div>
  </section>
);
