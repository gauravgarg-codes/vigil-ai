"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import type { CopilotMessage, PrivilegedUser } from "@/lib/types";
import { getCopilotResponse, SUGGESTED_PROMPTS } from "@/lib/copilotEngine";
import { Sparkles, Send, Bot, User } from "lucide-react";

export function Copilot({ users }: { users: PrivilegedUser[] }) {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi, I'm the VIGIL Copilot. Ask me why a session is risky, which analyst to investigate first, or ask for an executive summary.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  function send(text: string) {
    if (!text.trim()) return;
    const userMsg: CopilotMessage = {
      id: `m-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsThinking(true);

    setTimeout(() => {
      const reply = getCopilotResponse(text, users);
      setMessages((m) => [
        ...m,
        { id: `m-${Date.now()}-r`, role: "assistant", content: reply, timestamp: new Date().toISOString() },
      ]);
      setIsThinking(false);
    }, 650);
  }

  return (
    <Card className="flex h-[560px] flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan" /> AI Copilot
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col overflow-hidden">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    m.role === "user" ? "bg-electric/20 text-electric" : "bg-cyan/20 text-cyan"
                  }`}
                >
                  {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                </div>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${
                    m.role === "user"
                      ? "bg-electric/15 text-ink"
                      : "border border-hairline bg-panel text-ink-muted"
                  }`}
                >
                  {m.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isThinking && (
            <div className="flex items-center gap-2 pl-9 text-xs text-ink-faint">
              <span className="h-1.5 w-1.5 animate-flicker rounded-full bg-cyan" />
              <span className="h-1.5 w-1.5 animate-flicker rounded-full bg-cyan [animation-delay:0.2s]" />
              <span className="h-1.5 w-1.5 animate-flicker rounded-full bg-cyan [animation-delay:0.4s]" />
              analyzing session data…
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.slice(0, 3).map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="rounded-full border border-hairline px-2.5 py-1 text-[11px] text-ink-muted hover:border-cyan/40 hover:text-cyan"
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="mt-3 flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about any privileged session…"
            className="flex-1 rounded-xl border border-hairline bg-panel px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-cyan/50 focus:outline-none"
          />
          <button
            type="submit"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-electric to-cyan text-void hover:brightness-110"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </CardContent>
    </Card>
  );
}
