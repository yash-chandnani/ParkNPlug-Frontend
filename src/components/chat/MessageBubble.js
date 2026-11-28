import { timeText } from "@/lib/format";

export default function MessageBubble({ message, mine, showRead }) {
  const cls = ["bubble", mine ? "mine" : "theirs", message.senderRole === "admin" ? "admin" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {message.senderRole === "admin" ? <span className="bubble-from mono">ParkNPlug</span> : null}
      <p>{message.body}</p>
      <span className="bubble-meta mono">
        {timeText(message.createdAt)}
        {mine && showRead ? (message.readAt ? " · Read" : " · Sent") : ""}
      </span>
    </div>
  );
}
