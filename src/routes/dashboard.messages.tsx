import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { messages } from "@/lib/data";
import { Send } from "lucide-react";

export const Route = createFileRoute("/dashboard/messages")({ component: Messages });

function Messages() {
  const [active, setActive] = useState(messages[0].id);
  const current = messages.find((m) => m.id === active)!;

  return (
    <div>
      <h2 className="font-serif text-3xl tracking-tight">Messages</h2>
      <div className="mt-6 grid h-[560px] overflow-hidden rounded-lg border hairline md:grid-cols-[260px_1fr]">
        <ul className="divide-y hairline overflow-y-auto border-r hairline">
          {messages.map((m) => (
            <li key={m.id}>
              <button onClick={() => setActive(m.id)} className={`block w-full px-4 py-4 text-left transition-colors ${active === m.id ? "bg-accent" : "hover:bg-accent/50"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{m.name}</span>
                  <span className="text-[10px] text-muted-foreground">{m.time}</span>
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">{m.listing}</div>
                <p className="mt-1 truncate text-xs text-muted-foreground">{m.last}</p>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-col">
          <header className="border-b hairline px-6 py-4">
            <div className="font-medium">{current.name}</div>
            <div className="text-xs text-muted-foreground">{current.listing}</div>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-6">
            {current.thread.map((t, i) => (
              <div key={i} className={`flex ${t.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${t.from === "me" ? "bg-foreground text-background" : "border hairline bg-card"}`}>
                  {t.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2 border-t hairline p-3">
            <input className="flex-1 rounded-md border hairline bg-background px-3 py-2 text-sm outline-none focus:border-foreground" placeholder="Write a message…" />
            <button className="grid h-9 w-9 place-items-center rounded-md bg-foreground text-background hover:opacity-90"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      </div>
    </div>
  );
}
