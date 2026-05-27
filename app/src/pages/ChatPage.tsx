import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Leaf, Loader2, Menu, Send, X } from "lucide-react";
import ChatHistory from "./ChatHistory";

type Message = {
  id: number;
  from: "ana" | "user";
  text: string;
};

type Conversation = {
  id: string;
  title: string;
  lastMessage: string;
  date: string;
  messages: Message[];
};

const initialMessage: Message = {
  id: 1,
  from: "ana",
  text: "Oi 😄 A Ana aqui. O que aconteceu aí na lavoura? 🌱",
};

function today() {
  return new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });
}

function createNewConversation(): Conversation {
  return {
    id: `chat-${Date.now()}`,
    title: "Nova conversa",
    lastMessage: "Conversa iniciada",
    date: today(),
    messages: [initialMessage],
  };
}

async function askBackend(message: string, history: Message[]) {
  const endpoint =
    import.meta.env.VITE_ANA_CHAT_URL || import.meta.env.VITE_API_URL;

  console.log("API usada:", endpoint);

  if (!endpoint) return null;

  try {
    const url = String(endpoint).endsWith("/site-chat")
      ? endpoint
      : `${String(endpoint).replace(/\/$/, "")}/site-chat`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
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

export default function ChatPage() {
  const listRef = useRef<HTMLDivElement>(null);

  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem("ana_conversations");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        return [];
      }
    }

    return [
      {
        id: "today",
        title: "Conversa de hoje",
        lastMessage: "Comece sua conversa com a Ana",
        date: today(),
        messages: [initialMessage],
      },
    ];
  });

  const [activeId, setActiveId] = useState(() => {
    return localStorage.getItem("ana_active_conversation") || "today";
  });

  const activeConversation = useMemo(() => {
    return (
      conversations.find((conversation) => conversation.id === activeId) ||
      conversations[0]
    );
  }, [conversations, activeId]);

  const messages = activeConversation?.messages || [initialMessage];

  useEffect(() => {
    localStorage.setItem("ana_conversations", JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    if (activeId) {
      localStorage.setItem("ana_active_conversation", activeId);
    }
  }, [activeId]);

  useEffect(() => {
    if (!activeConversation && conversations.length > 0) {
      setActiveId(conversations[0].id);
    }
  }, [activeConversation, conversations]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  function updateActiveConversation(updatedMessages: Message[]) {
    setConversations((prev) =>
      prev.map((conversation) => {
        if (conversation.id !== activeId) return conversation;

        const last = updatedMessages[updatedMessages.length - 1];

        return {
          ...conversation,
          messages: updatedMessages,
          lastMessage: last?.text || conversation.lastMessage,
          date: today(),
          title:
            conversation.title === "Nova conversa" && updatedMessages.length > 1
              ? updatedMessages[1]?.text.slice(0, 32) || conversation.title
              : conversation.title,
        };
      })
    );
  }

  function handleNewChat() {
    const newConversation = createNewConversation();

    setConversations((prev) => [newConversation, ...prev]);
    setActiveId(newConversation.id);
    setMobileHistoryOpen(false);
  }

  function handleDeleteChat(id: string) {
    const confirmDelete = window.confirm("Excluir essa conversa?");
    if (!confirmDelete) return;

    setConversations((prev) => {
      const filtered = prev.filter((conversation) => conversation.id !== id);

      if (filtered.length === 0) {
        const newConversation = createNewConversation();
        setActiveId(newConversation.id);
        return [newConversation];
      }

      if (activeId === id) {
        setActiveId(filtered[0].id);
      }

      return filtered;
    });

    setMobileHistoryOpen(false);
  }

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      from: "user",
      text,
    };

    const nextMessages = [...messages, userMessage];

    updateActiveConversation(nextMessages);
    setInput("");
    setLoading(true);

    const backendReply = await askBackend(text, nextMessages);

    const reply =
      backendReply ||
      "Minha conexão deu uma travada aqui 😅 pode tentar de novo rapidinho?";

    setTimeout(() => {
      const anaMessage: Message = {
        id: Date.now() + 1,
        from: "ana",
        text: reply,
      };

      updateActiveConversation([...nextMessages, anaMessage]);
      setLoading(false);
    }, 900);
  }

  const whatsappUrl = useMemo(() => {
    const text = encodeURIComponent("Olá, quero continuar com a Ana Agro 🌱");
    return `https://wa.me/5518996308001?text=${text}`;
  }, []);

  return (
    <div className="min-h-screen bg-[#020806] text-white">
      <div className="flex h-screen">
        <ChatHistory
          conversations={conversations}
          activeId={activeId}
          onSelect={(id) => {
            setActiveId(id);
            setMobileHistoryOpen(false);
          }}
          onNewChat={handleNewChat}
          onDelete={handleDeleteChat}
        />

        {mobileHistoryOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 md:hidden">
            <div className="h-full w-[85%] max-w-[340px] bg-[#06110c]">
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <span className="font-semibold">Histórico</span>
                <button onClick={() => setMobileHistoryOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ChatHistory
                conversations={conversations}
                activeId={activeId}
                onSelect={(id) => {
                  setActiveId(id);
                  setMobileHistoryOpen(false);
                }}
                onNewChat={handleNewChat}
                onDelete={handleDeleteChat}
              />
            </div>
          </div>
        )}

        <main className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-white/10 bg-[#06110c] px-4 py-4 md:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileHistoryOpen(true)}
                className="rounded-full p-2 hover:bg-white/10 md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                onClick={() => (window.location.href = "/")}
                className="hidden rounded-full p-2 hover:bg-white/10 md:block"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-brand/20 text-green-brand">
                <Leaf className="h-5 w-5" />
              </div>

              <div>
                <h1 className="font-semibold">Ana Agro</h1>
                <p className="text-xs text-green-brand">online agora 🌱</p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-green-brand/40 px-4 py-2 text-xs font-semibold text-green-brand hover:bg-green-brand hover:text-dark"
            >
              WhatsApp
            </a>
          </header>

          <section
            ref={listRef}
            className="flex-1 space-y-4 overflow-y-auto bg-[radial-gradient(circle_at_top_right,rgba(44,201,122,0.08),transparent_35%)] px-4 py-6 md:px-10"
          >
            <div className="mx-auto max-w-3xl space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed md:text-base ${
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
          </section>

          <footer className="border-t border-white/10 bg-[#06110c] p-4 md:px-10">
            <div className="mx-auto flex max-w-3xl items-center gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") sendMessage();
                }}
                placeholder="Digite sua dúvida..."
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/35 px-5 py-4 text-sm text-light-text outline-none placeholder:text-muted-text focus:border-green-brand"
              />

              <button
                type="button"
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="flex h-13 w-13 items-center justify-center rounded-full bg-green-brand p-4 text-dark hover:bg-green-light disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-white/35">
              No plano Pro, você continua essa conversa direto no WhatsApp.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}