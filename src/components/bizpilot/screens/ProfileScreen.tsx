import { DashboardLayout } from "@/components/bizpilot/DashboardLayout";
import type { AppScreen } from "@/lib/bizpilotTypes";
import { merchantProfile } from "@/lib/mockData";

export function ProfileScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  return (
    <DashboardLayout active="profile" onNavigate={onNavigate}>
      <div className="space-y-5">
        <h1 className="text-2xl font-bold">Profile</h1>
        <div className="rounded-md bg-white p-5">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#E8F5EE] text-xl font-bold text-[#0A6E3F]">A</div>
            <div>
              <p className="font-bold">Amaka</p>
              <p className="text-sm text-[#6B7280]">{merchantProfile.businessName}</p>
            </div>
          </div>
        </div>
        <div className="rounded-md bg-white p-5 text-sm text-[#6B7280]">
          Settings are intentionally light in this prototype. The main demo lives in dashboard, transactions, and Ask BizPilot.
        </div>
      </div>
    </DashboardLayout>
  );
}
