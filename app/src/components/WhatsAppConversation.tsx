import { useRef, useState, useCallback, useEffect } from "react";
import { Phone, Video, MoreVertical, ArrowLeft, Smile, Paperclip, Mic } from "lucide-react";

interface Message {
  id: number;
  sender: "producer" | "ana";
  text: string;
  time: string;
}

interface WhatsAppConversationProps {
  messages: Message[];
  showHeader?: boolean;
  showInput?: boolean;
  compact?: boolean;
  className?: string;
  autoPlay?: boolean;
}

function TypingIndicator() {
  return (
    <div className="flex justify-start mb-3">
      <div className="bg-whatsapp-bubble-other rounded-2xl rounded-tl-none px-4 py-3 min-w-[60px]">
        <div className="flex gap-1">
          <span
            className="w-1.5 h-1.5 rounded-full bg-whatsapp-meta inline-block animate-typing-dot"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-whatsapp-meta inline-block animate-typing-dot"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-whatsapp-meta inline-block animate-typing-dot"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  visible,
  compact,
}: {
  message: Message;
  visible: boolean;
  compact?: boolean;
}) {
  const isProducer = message.sender === "producer";

  return (
    <div
      className={`flex mb-3 transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-2 scale-95"
      } ${isProducer ? "justify-end" : "justify-start"}`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}
    >
      <div
        className={`relative font-whatsapp text-[0.875rem] leading-[1.35] max-w-[80%] ${
          compact ? "px-3 py-2" : "px-3 py-2"
        } ${
          isProducer
            ? "bg-whatsapp-bubble-me text-whatsapp-text rounded-2xl rounded-tr-none"
            : "bg-whatsapp-bubble-other text-whatsapp-text rounded-2xl rounded-tl-none"
        }`}
      >
        <p className="whitespace-pre-line">{message.text}</p>
        <div className={`flex items-center gap-1 mt-1 justify-end`}>
          <span className="text-[0.6875rem] text-whatsapp-meta">{message.time}</span>
          {isProducer && (
            <svg width="16" height="11" viewBox="0 0 16 11" fill="none" className="ml-0.5">
              <path
                d="M1 5.5L4.5 9L10 1"
                stroke="#53bdeb"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 5.5L9.5 9L15 1"
                stroke="#53bdeb"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default function WhatsAppConversation({
  messages,
  showHeader = true,
  showInput = true,
  compact = false,
  className = "",
  autoPlay = true,
}: WhatsAppConversationProps) {
  const [visibleMessages, setVisibleMessages] = useState<Set<number>>(new Set());
  const [showTyping, setShowTyping] = useState(false);
  // FIX: use an array of timeouts to avoid leaking timers on reset
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isRunning = useRef(false);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const addTimeout = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const runConversation = useCallback(() => {
    if (isRunning.current || !autoPlay) return;
    isRunning.current = true;

    const showNextMessage = (index: number) => {
      if (index >= messages.length) {
        // Conversation complete, pause then reset
        addTimeout(() => {
          setVisibleMessages(new Set());
          isRunning.current = false;
          addTimeout(() => runConversation(), 500);
        }, 5000);
        return;
      }

      const message = messages[index];
      const isFromAna = message.sender === "ana";

      if (isFromAna) {
        setShowTyping(true);
        addTimeout(() => {
          setShowTyping(false);
          setVisibleMessages((prev) => new Set([...prev, message.id]));
          addTimeout(() => showNextMessage(index + 1), 2000);
        }, 2000);
      } else {
        addTimeout(() => {
          setVisibleMessages((prev) => new Set([...prev, message.id]));
          addTimeout(() => showNextMessage(index + 1), 2000);
        }, 1500);
      }
    };

    addTimeout(() => showNextMessage(0), 1500);
  }, [messages, autoPlay, addTimeout]);

  useEffect(() => {
    if (autoPlay) {
      runConversation();
    } else {
      setVisibleMessages(new Set(messages.map((m) => m.id)));
    }
    return () => {
      clearAllTimeouts();
      isRunning.current = false;
    };
  }, [autoPlay, runConversation, clearAllTimeouts, messages]);

  return (
    <div
      className={`bg-whatsapp-bg rounded-3xl overflow-hidden shadow-whatsapp ${className}`}
      style={{ maxWidth: compact ? "360px" : "480px", width: "100%" }}
    >
      {showHeader && (
        <div className="bg-whatsapp-bar px-4 py-3 flex items-center gap-3 border-b border-white/5">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <ArrowLeft className="w-5 h-5 text-whatsapp-text md:hidden" />
            <div className="w-10 h-10 rounded-full bg-green-brand/20 flex items-center justify-center flex-shrink-0">
              <span className="text-green-brand font-semibold text-sm">A</span>
            </div>
            <div className="min-w-0">
              <h4 className="text-whatsapp-text font-medium text-[1rem] leading-tight truncate">
                Ana Agro
              </h4>
              <p className="text-green-brand text-[0.75rem]">online</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-whatsapp-text">
            <Video className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            <Phone className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            <MoreVertical className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      )}

      <div
        className={`px-4 py-4 ${compact ? "min-h-[300px]" : "min-h-[400px]"}`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          backgroundColor: "#0b141a",
        }}
      >
        <div className="flex justify-center mb-4">
          <span className="bg-whatsapp-bubble-other/60 text-whatsapp-meta text-[0.75rem] px-3 py-1 rounded-lg">
            Hoje
          </span>
        </div>

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            visible={visibleMessages.has(message.id)}
            compact={compact}
          />
        ))}

        {showTyping && <TypingIndicator />}
      </div>

      {showInput && (
        <div className="bg-whatsapp-bar px-3 py-2 flex items-center gap-2">
          <Smile className="w-6 h-6 text-whatsapp-meta cursor-pointer hover:text-whatsapp-text transition-colors flex-shrink-0" />
          <Paperclip className="w-5 h-5 text-whatsapp-meta cursor-pointer hover:text-whatsapp-text transition-colors flex-shrink-0" />
          <div className="flex-1 bg-[#2a3942] rounded-full px-4 py-2">
            <span className="text-whatsapp-meta text-[0.875rem]">Digite uma mensagem</span>
          </div>
          <Mic className="w-5 h-5 text-whatsapp-meta cursor-pointer hover:text-whatsapp-text transition-colors flex-shrink-0" />
        </div>
      )}
    </div>
  );
}
