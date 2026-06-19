import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Msg {
  id: number;
  from: 'bot' | 'me';
  text: string;
}

const greetings: Msg[] = [
  {
    id: 0,
    from: 'bot',
    text: "Hi! I'm PetCare-AI 🐾 — your assistant for pets, products, grooming and vet questions. How can I help?",
  },
];

const suggestions = [
  'Recommend food for my puppy',
  "When is my pet's next vaccination?",
  'Help me adopt',
  'Book a grooming slot',
];

const cannedAnswers: Array<{ match: RegExp; reply: string }> = [
  {
    match: /food|diet|meal|feed/i,
    reply:
      "For puppies under 1 year, I'd recommend a high-protein dry food like our PawPlus Premium Dry Dog Food. Want me to add it to your cart?",
  },
  {
    match: /vaccin|booster|shot/i,
    reply:
      "Your last vaccination record shows the next booster is due in 4 months. I can remind you 7 days before — would you like that?",
  },
  {
    match: /adopt/i,
    reply:
      "We currently have 2 lovely pets up for adoption — Charlie (Beagle) and Mochi (Rabbit). Visit our Adoption Center to learn more!",
  },
  {
    match: /groom|bath|spa|nail|hair/i,
    reply:
      'Bath & Blow Dry, Hair Cut, Nail Trim and Spa Package are all available today. The Spa Package is our most popular — shall I book it?',
  },
  {
    match: /vet|doctor|appoint|sick/i,
    reply:
      "Dr. Anika Sharma (12 yrs experience) has a slot at 14:00 today. I can book it for you — just say the word!",
  },
  {
    match: /price|cost|cheap/i,
    reply:
      "Pet prices start from ₹800 (Betta Fish) up to ₹35,000 (Golden Retriever). Adoption is always free — only a token processing fee.",
  },
  {
    match: /order|track|deliver/i,
    reply:
      'Your most recent order ORD-2026-1042 is shipped and arriving by 18 Jun. Tap the bell icon for live updates.',
  },
];

function answerFor(text: string): string {
  const hit = cannedAnswers.find((a) => a.match.test(text));
  if (hit) return hit.reply;
  return "Got it! I'll forward that to a human assistant who'll be in touch within 1 business day. Is there anything else I can help with right now?";
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>(greetings);
  const listRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [msgs, open]);

  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    const my: Msg = { id: idRef.current++, from: 'me', text: value };
    setMsgs((m) => [...m, my]);
    setInput('');
    setTimeout(() => {
      const reply: Msg = { id: idRef.current++, from: 'bot', text: answerFor(value) };
      setMsgs((m) => [...m, reply]);
    }, 600);
  }

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'fixed bottom-5 right-5 z-[60] w-14 h-14 rounded-full bg-brand-500 text-white shadow-soft-lg grid place-items-center',
          'hover:bg-brand-600 hover:scale-105 active:scale-95 transition-all',
        )}
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="bot"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Bot className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-white animate-pulse" />
        )}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-24 right-5 z-[60] w-[360px] max-w-[92vw] h-[520px] max-h-[78vh] bg-white rounded-3xl shadow-soft-lg border border-gray-100 flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 bg-gradient-to-r from-brand-500 to-brand-600 text-white flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-white/20 grid place-items-center">
                <Bot className="w-5 h-5" />
              </span>
              <div className="flex-1">
                <p className="font-display font-semibold">PetCare-AI</p>
                <p className="text-xs text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" /> Online
                </p>
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI
              </span>
            </div>

            <div ref={listRef} className="flex-1 overflow-auto p-4 space-y-3 bg-gray-50">
              {msgs.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    'flex',
                    m.from === 'me' ? 'justify-end' : 'justify-start',
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[78%] text-sm px-3.5 py-2.5 rounded-2xl leading-snug',
                      m.from === 'me'
                        ? 'bg-brand-500 text-white rounded-br-sm'
                        : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm shadow-sm',
                    )}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {msgs.length <= 1 && (
                <div className="pt-2">
                  <p className="text-xs text-gray-500 mb-2 font-medium">Try asking:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => send(s)}
                        className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-gray-200 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-gray-100 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                className="flex-1 h-10 px-4 rounded-full bg-gray-100 border border-transparent focus:bg-white focus:border-brand-300 focus:outline-none text-sm transition-colors"
              />
              <button
                type="submit"
                className="w-10 h-10 grid place-items-center rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors disabled:opacity-50"
                disabled={!input.trim()}
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
