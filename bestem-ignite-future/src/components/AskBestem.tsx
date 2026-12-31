import { FormEvent, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// The Cloudflare Worker that answers. The box hides if this is empty.
const ASSISTANT_URL: string = "https://withered-dust-5c9e.znitetech-bloomi.workers.dev";

const AskBestem = () => {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [log, setLog] = useState<{ q: string; a: string }[]>([]);
  const [busy, setBusy] = useState(false);

  if (!ASSISTANT_URL) return null;

  const ask = async (e: FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q || busy) return;
    setBusy(true);
    let a = "I can't answer just now. Please email info@bestem.cc.";
    try {
      const res = await fetch(ASSISTANT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      a = (await res.json()).answer || a;
    } catch {
      // keep the fallback answer
    }
    setLog((l) => [...l, { q, a }]);
    setQuestion("");
    setBusy(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      {open && (
        <section aria-label="Ask BeSTEM" className="glass-nav w-[min(22rem,calc(100vw-2rem))] rounded-2xl p-4">
          <h2 className="text-lg font-semibold text-primary">Ask BeSTEM</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            You're chatting with an AI, not a person, and it can be wrong. Don't type your name, phone number or other personal details. Your question goes to Cloudflare. Problem with an answer? Email info@bestem.cc.
          </p>
          <div aria-live="polite" className="mt-3 max-h-[40vh] space-y-3 overflow-y-auto text-sm">
            {log.map((m, i) => (
              <div key={i}>
                <p className="ml-8 rounded-xl bg-primary px-3 py-2 text-primary-foreground">{m.q}</p>
                <p className="mr-8 mt-2 rounded-xl bg-white/80 px-3 py-2 text-foreground">{m.a}</p>
              </div>
            ))}
            {busy && <p className="text-muted-foreground">Thinking...</p>}
          </div>
          <form onSubmit={ask} className="mt-3 flex gap-2">
            <Input autoFocus aria-label="Your question" placeholder="Ask about our classes" maxLength={500} value={question} onChange={(e) => setQuestion(e.target.value)} />
            <Button type="submit" disabled={busy}>Ask</Button>
          </form>
        </section>
      )}
      <Button
        size="icon"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat"}
        className="h-14 w-14 rounded-full shadow-lg [&_svg]:size-6"
      >
        {open ? <X /> : <MessageCircle />}
      </Button>
    </div>
  );
};

export default AskBestem;
