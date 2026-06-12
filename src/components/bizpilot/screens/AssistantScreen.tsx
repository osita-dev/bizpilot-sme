import { useMemo, useRef, useState } from "react";
import { Mic, Send } from "lucide-react";

import { DashboardLayout } from "@/components/bizpilot/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFinanceData } from "@/hooks/use-finance-data";
import { quickQuestions } from "@/lib/bizpilotConfig";
import type { AppScreen, ChatMessage } from "@/lib/bizpilotTypes";
import { buildBizPilotSystemPrompt, getMockBizPilotResponse } from "@/lib/finance";
import { cn } from "@/lib/utils";

export function AssistantScreen({ onNavigate }: { onNavigate: (screen: AppScreen) => void }) {
  const { clean } = useFinanceData();
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", text: "Ask me anything about your business finances." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(2);
  const systemPrompt = useMemo(() => buildBizPilotSystemPrompt(clean), [clean]);

  const sendQuestion = (question: string) => {
    if (!question.trim()) return;

    setMessages((current) => [...current, { id: nextId.current++, role: "user", text: question }]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { id: nextId.current++, role: "assistant", text: getMockBizPilotResponse(question) }]);
    }, 900);

    const claudeRequestPayload = { system: systemPrompt, user: question };
    void claudeRequestPayload;
  };

  return (
    <DashboardLayout active="assistant" onNavigate={onNavigate}>
      <div className="flex min-h-[620px] flex-col space-y-4">
        <div>
          <h1 className="text-2xl font-bold">Ask BizPilot</h1>
          <p className="text-sm text-[#6B7280]">Ask me anything about your business finances</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {quickQuestions.map((question) => (
            <button className="rounded-md border bg-white p-3 text-left text-sm font-semibold hover:border-[#0A6E3F]" key={question} onClick={() => sendQuestion(question)} type="button">
              {question}
            </button>
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-3 overflow-auto rounded-md bg-[#F3F4F6] p-3">
          {messages.map((message) => (
            <div className={cn("max-w-[82%] rounded-md px-4 py-3 text-sm leading-6", message.role === "user" ? "ml-auto bg-[#0A6E3F] text-white" : "bg-white text-[#1A1A1A]")} key={message.id}>
              {message.text}
            </div>
          ))}
          {typing && (
            <div className="w-fit rounded-md bg-white px-4 py-3 text-sm text-[#6B7280]">
              <span className="inline-flex gap-1">
                <span className="size-1.5 animate-bounce rounded-full bg-[#6B7280]" />
                <span className="size-1.5 animate-bounce rounded-full bg-[#6B7280] [animation-delay:120ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-[#6B7280] [animation-delay:240ms]" />
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 rounded-md border bg-white p-2">
          <Button aria-label="Voice input" size="icon" type="button" variant="ghost">
            <Mic className="size-5 text-[#6B7280]" />
          </Button>
          <Input
            className="h-11 border-0 shadow-none focus-visible:ring-0"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => event.key === "Enter" && sendQuestion(input)}
            placeholder="Ask about sales, profit, or expenses"
            value={input}
          />
          <Button aria-label="Send message" className="bg-[#0A6E3F] hover:bg-[#095b35]" onClick={() => sendQuestion(input)} size="icon" type="button">
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
