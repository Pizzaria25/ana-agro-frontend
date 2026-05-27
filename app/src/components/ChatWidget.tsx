import { useEffect, useMemo, useRef, useState } from "react";
import { Send, X, Leaf, MessageCircle, Loader2 } from "lucide-react";

type Message = {
  id: number;
  from: "ana" | "user";
  text: string;
};

async function askBackend(message: string, history: Message[]) {
  const endpoint = import.meta.env.VITE_ANA_CHAT_URL || import.meta.env.VITE_API_URL;

  console.log("API usada:", endpoint);

  if (!endpoint) {
    console.error("VITE_API_URL não configurada");
    return null;
  }

  try {
    const url = String(endpoint).endsWith("/site-chat")
      ? endpoint
      : `${String(endpoint).replace(/\/$/, "")}/site-chat`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: history.map((m) => ({
          role: m.from === "ana" ? "assistant" : "user",
          content: m.text,
        })),
        source: "site",
      }),
    });

    if (!response.ok) {
      console.error("Erro API:", response.status, await response.text());
      return null;
    }

    const data = await response.json();
    return data.reply || data.message || data.text || null;
  } catch (error) {
    console.error("Erro backend:", error);
    return null;
  }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("ana_chat_history");
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 1,
        from: "ana",
        text: "Oi 😄 A Ana aqui. O que aconteceu aí na lavoura? 🌱",
      },
    ];
  });

  const whatsappUrl = useMemo(() => {
    const text = encodeURIComponent("Olá, quero conhecer a Ana Agro 🌱");
    return `https://wa.me/5518996308001?text=${text}`;
  }, []);

  useEffect(() => {
    localStorage.setItem("ana_chat_history", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    function openChat() {
      setOpen(true);
    }

    window.addEventListener("ana:open-chat", openChat);
    return () => window.removeEventListener("ana:open-chat", openChat);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading, open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      from: "user",
      text,
    };

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    const backendReply = await askBackend(text, nextMessages);

    const reply =
      backendReply ||
      "Estou com instabilidade aqui 😅 tenta novamente daqui a pouco.";

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "ana",
          text: reply,
        },
      ]);
      setLoading(false);
    }, 900);
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-5 z-[700] flex items-center gap-2 rounded-full bg-green-brand px-5 py-4 text-sm font-semibold text-dark shadow-[0_0_35px_rgba(44,201,122,0.28)] transition-all duration-200 hover:-translate-y-1 hover:bg-green-light md:right-8"
        >
          <MessageCircle className="h-5 w-5" />
          Conversar com Ana
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[700] flex items-end justify-center bg-black/35 p-0 backdrop-blur-sm md:items-center md:p-6">
          <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#04100b] shadow-2xl md:h-[620px] md:max-w-[390px] md:rounded-[2rem] md:border md:border-green-brand/25">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#071a12] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-brand/20 text-green-brand">
                  <Leaf className="h-5 w-5" />
                </div>

                <div>
                  <div className="font-semibold text-light-text">Ana Agro</div>
                  <div className="text-xs text-green-brand">online agora 🌱</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-muted-text hover:bg-white/10 hover:text-light-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.from === "ana"
                      ? "rounded-tl-md bg-[#1b2a22] text-light-text"
                      : "ml-auto rounded-tr-md bg-green-brand text-dark"
                  }`}
                >
                  {message.text}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md bg-[#1b2a22] px-4 py-3 text-sm text-muted-text">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Ana está digitando...
                </div>
              )}
            </div>

            <div className="border-t border-white/10 bg-[#06110c] p-4">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendMessage();
                  }}
                  placeholder="Digite sua dúvida..."
                  className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/35 px-4 py-3 text-sm text-light-text outline-none placeholder:text-muted-text focus:border-green-brand"
                />

                <button
                  type="button"
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-green-brand text-dark hover:bg-green-light disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center text-xs text-muted-text hover:text-green-brand"
              >
                Continuar no WhatsApp com a Ana
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}