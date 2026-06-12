import { useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";

import { Logo } from "@/components/bizpilot/Logo";
import { ScreenFrame } from "@/components/bizpilot/ScreenFrame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { accountOptions } from "@/lib/mockData";

type AccountsScreenProps = {
  selected: string[];
  setSelected: (accounts: string[]) => void;
  onNext: () => void;
};

export function AccountsScreen({ selected, setSelected, onNext }: AccountsScreenProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const filteredOptions = accountOptions.filter((account) => account.toLowerCase().includes(query.toLowerCase()));

  const addAccount = (account: string) => {
    if (!selected.includes(account)) {
      setSelected([...selected, account]);
    }
    setQuery("");
    setOpen(false);
  };

  return (
    <ScreenFrame className="bg-white">
      <div className="flex items-center justify-between">
        <Logo compact />
        <span className="rounded-full bg-[#E8F5EE] px-3 py-1 text-xs font-semibold text-[#0A6E3F]">{selected.length} selected</span>
      </div>
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Connect your accounts</h1>
          <p className="text-sm leading-6 text-[#6B7280]">Select the banks and wallets you use for business</p>
        </div>
        <div className="relative">
          <div className="flex h-12 items-center gap-2 rounded-md border border-[#D1D5DB] px-3">
            <Search className="size-4 text-[#6B7280]" />
            <Input
              className="h-10 border-0 px-0 shadow-none focus-visible:ring-0"
              onChange={(event) => {
                setQuery(event.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Search banks and wallets"
              value={query}
            />
            <ChevronDown className="size-4 text-[#6B7280]" />
          </div>
          {open && (
            <div className="absolute z-10 mt-2 max-h-64 w-full overflow-auto rounded-md border bg-white p-2 shadow-xl">
              {filteredOptions.map((account) => (
                <button
                  className="flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-sm hover:bg-[#E8F5EE]"
                  key={account}
                  onClick={() => addAccount(account)}
                  type="button"
                >
                  <span>{account}</span>
                  {selected.includes(account) && <Check className="size-4 text-[#0A6E3F]" />}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {selected.map((account) => (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F5EE] px-3 py-2 text-sm font-medium text-[#0A6E3F]" key={account}>
              {account}
              <button aria-label={`Remove ${account}`} onClick={() => setSelected(selected.filter((item) => item !== account))} type="button">
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      </div>
      <Button className="h-12 w-full bg-[#0A6E3F] text-base hover:bg-[#095b35]" disabled={selected.length === 0} onClick={onNext}>
        Connect accounts
      </Button>
    </ScreenFrame>
  );
}
