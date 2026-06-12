export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="flex size-9 items-center justify-center rounded-md bg-[#0A6E3F] text-sm font-bold text-white">
        BP
      </div>
      {!compact && <span className="text-2xl font-bold text-[#0A6E3F]">BizPilot</span>}
    </div>
  );
}
