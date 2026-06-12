import { Check, ChevronDown, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { institutionOptions } from "@/lib/bizpilot-data";

type LinkAccountsScreenProps = {
  search: string;
  selectedAccounts: string[];
  onSearchChange: (search: string) => void;
  onToggleAccount: (account: string) => void;
  onConnect: () => void;
};

export const LinkAccountsScreen = ({
  search,
  selectedAccounts,
  onSearchChange,
  onToggleAccount,
  onConnect,
}: LinkAccountsScreenProps) => {
  const filteredInstitutions = institutionOptions.filter((option: string) =>
    option.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="flex flex-1 flex-col gap-5">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Connect your accounts</h1>
        <p className="text-[#6B7280]">Select the banks and wallets you use for business</p>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-3.5 text-[#6B7280]" size={18} />
        <Input
          className="h-12 rounded-xl bg-white pl-10"
          placeholder="Search banks and wallets"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <ChevronDown className="absolute right-3 top-3.5 text-[#6B7280]" size={18} />
      </div>
      <div className="flex flex-wrap gap-2">
        {selectedAccounts.map((account: string) => (
          <button
            key={account}
            className="flex items-center gap-2 rounded-full bg-[#E8F5EE] px-3 py-2 text-sm font-semibold text-[#0A6E3F]"
            onClick={() => onToggleAccount(account)}
            type="button"
          >
            {account}
            <X size={14} />
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-auto rounded-xl border bg-white p-2">
        {filteredInstitutions.map((option) => {
          const selected = selectedAccounts.includes(option);
          return (
            <button
              key={option}
              className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left hover:bg-[#F7FAF8]"
              onClick={() => onToggleAccount(option)}
              type="button"
            >
              <span className="font-medium">{option}</span>
              {selected && <Check className="text-[#0A6E3F]" size={18} />}
            </button>
          );
        })}
      </div>
      <Button
        className="h-12 bg-[#0A6E3F] text-base hover:bg-[#075b34]"
        disabled={selectedAccounts.length === 0}
        onClick={onConnect}
      >
        Connect accounts
      </Button>
    </section>
  );
};
