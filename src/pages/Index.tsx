import { useState } from "react";

import { AppShell } from "@/components/bizpilot/AppShell";
import { AccountsScreen } from "@/components/bizpilot/screens/AccountsScreen";
import { AssistantScreen } from "@/components/bizpilot/screens/AssistantScreen";
import { ConnectingScreen } from "@/components/bizpilot/screens/ConnectingScreen";
import { DashboardScreen } from "@/components/bizpilot/screens/DashboardScreen";
import { OtpScreen } from "@/components/bizpilot/screens/OtpScreen";
import { PhoneScreen } from "@/components/bizpilot/screens/PhoneScreen";
import { ProfileScreen } from "@/components/bizpilot/screens/ProfileScreen";
import { SplashScreen } from "@/components/bizpilot/screens/SplashScreen";
import { TransactionsScreen } from "@/components/bizpilot/screens/TransactionsScreen";
import { WelcomeScreen } from "@/components/bizpilot/screens/WelcomeScreen";
import { preferredAccounts } from "@/lib/bizpilotConfig";
import type { AppScreen } from "@/lib/bizpilotTypes";

const Index = () => {
  const [screen, setScreen] = useState<AppScreen>("splash");
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>(preferredAccounts);

  return (
    <AppShell>
      {screen === "splash" && <SplashScreen onDone={() => setScreen("welcome")} />}
      {screen === "welcome" && <WelcomeScreen onNext={() => setScreen("phone")} />}
      {screen === "phone" && <PhoneScreen onNext={() => setScreen("otp")} />}
      {screen === "otp" && <OtpScreen onNext={() => setScreen("accounts")} />}
      {screen === "accounts" && <AccountsScreen onNext={() => setScreen("connecting")} selected={selectedAccounts} setSelected={setSelectedAccounts} />}
      {screen === "connecting" && <ConnectingScreen onDone={() => setScreen("dashboard")} selected={selectedAccounts} />}
      {screen === "dashboard" && <DashboardScreen onNavigate={setScreen} />}
      {screen === "transactions" && <TransactionsScreen onNavigate={setScreen} />}
      {screen === "assistant" && <AssistantScreen onNavigate={setScreen} />}
      {screen === "profile" && <ProfileScreen onNavigate={setScreen} />}
    </AppShell>
  );
};

export default Index;
