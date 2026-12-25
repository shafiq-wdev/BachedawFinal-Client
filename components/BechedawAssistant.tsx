"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";

type Message = { role: "user" | "assistant"; content: string };

export default function BechedawAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm the Bechedaw Assistant. Ask me to find something to buy." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open]);

  const send = async () => {
    const query = input.trim();
    if (!query || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: query }]);
    setLoading(true);
    try {
      const res = await api<{ source?: string; recommendations?: string | any[]; reason?: string }>("/ai/assistant", {
        method: "POST",
        body: JSON.stringify({ query }),
      });
      const content =
        typeof res.recommendations === "string"
          ? res.recommendations
          : Array.isArray(res.recommendations)
            ? res.recommendations.map((r: any) => (typeof r === "string" ? r : `${r.title} — $${r.price}`)).join("\n")
            : "No recommendations available.";
      setMessages((m) => [...m, { role: "assistant", content: res.reason ? `${content}\n\n(${res.reason})` : content }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "I can't reach the assistant right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Bechedaw Assistant"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700"
      >
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-40 flex h-[28rem] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
          <div className="bg-blue-600 px-4 py-3 text-white">
            <p className="font-semibold">Bechedaw Assistant</p>
            <p className="text-xs text-blue-100">Grounded in live marketplace listings</p>
          </div>
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "text-right" : ""}>
                <div className={`inline-block max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 ${m.role === "user" ? "bg-blue-600 text-white" : "bg-slate-100"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && <p className="text-slate-400">Thinking…</p>}
          </div>
          <form
            className="flex gap-2 border-t p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for a recommendation…"
              className="flex-1 rounded-lg border px-3 py-2 text-sm"
            />
            <button disabled={loading} className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white disabled:opacity-50">
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
