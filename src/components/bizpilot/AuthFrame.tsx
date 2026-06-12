import type { ReactNode } from "react";

type AuthFrameProps = {
  children: ReactNode;
};

export const AuthFrame = ({ children }: AuthFrameProps) => (
  <main className="min-h-screen bg-[#F7FAF8] px-5 py-6 text-[#1A1A1A]">
    <div className="mx-auto flex min-h-[calc(100vh-48px)] w-full max-w-md flex-col">
      <div className="mb-8 flex items-center justify-between">
        <div className="text-xl font-bold text-[#0A6E3F]">BizPilot</div>
        <div className="rounded-full bg-[#E8F5EE] px-3 py-1 text-xs font-semibold text-[#0A6E3F]">
          Prototype
        </div>
      </div>
      {children}
    </div>
  </main>
);