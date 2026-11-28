import { timeText } from "@/lib/format";

export default function ConversationList({ conversations, activeId, userId, onSelect }) {
  if (!conversations.length) {
    return (
      <div className="chat-empty">
        <h3>No chats yet.</h3>
        <p>Open a space and press Chat with owner to start one.</p>
      </div>
    );
  }
  return (
    <ul className="chat-list">
      {conversations.map((c) => {
        const other = c.buyerId === userId ? c.sellerName : c.buyerName;
        const role = c.buyerId === userId ? "Owner" : "Driver";
        return (
          <li key={c.id}>
            <button type="button" className={"chat-item" + (c.id === activeId ? " is-on" : "")} onClick={() => onSelect(c.id)}>
              <span className="chat-item-top">
                <strong>{other}</strong>
                <span className="mono">{timeText(c.lastMessageAt)}</span>
              </span>
              <span className="chat-item-space mono">
                {role} · {c.spaceTitle}
              </span>
              <span className="chat-item-last">
                {c.lastMessage || "No messages yet"}
                {c.unread ? <span className="nav-badge">{c.unread}</span> : null}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
