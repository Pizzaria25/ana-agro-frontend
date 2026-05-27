import { Trash2 } from "lucide-react";

type Conversation = {
  id: string;
  title: string;
  lastMessage: string;
  date: string;
};

type Props = {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onDelete: (id: string) => void;
};

export default function ChatHistory({
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
}: Props) {
  return (
    <aside className="hidden h-screen w-[320px] border-r border-white/10 bg-[#06110c] p-4 text-white md:block">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Conversas</h2>
          <p className="text-xs text-white/40">Histórico com a Ana</p>
        </div>

        <button
          onClick={onNewChat}
          className="rounded-full bg-green-brand px-4 py-2 text-xs font-semibold text-dark hover:bg-green-light"
        >
          Nova
        </button>
      </div>

      <div className="space-y-2">
        {conversations.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
            Nenhuma conversa ainda.
          </div>
        )}

        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => onSelect(conversation.id)}
            className={`group w-full cursor-pointer rounded-2xl p-4 text-left transition ${
              activeId === conversation.id
                ? "border border-green-brand/30 bg-green-brand/15"
                : "border border-transparent bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="mb-1 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {conversation.title}
                </span>

                <span className="text-[10px] text-white/35">
                  {conversation.date}
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(conversation.id);
                }}
                className="rounded-full p-1 text-white/25 opacity-100 transition hover:bg-white/10 hover:text-red-400 md:opacity-0 md:group-hover:opacity-100"
                aria-label="Excluir conversa"
                title="Excluir conversa"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <p className="line-clamp-2 text-xs text-white/45">
              {conversation.lastMessage}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
}