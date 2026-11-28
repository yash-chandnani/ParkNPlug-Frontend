/** Status line under forms. message: { text, type: "ok" | "bad" } */
export default function FormMessage({ message }) {
  const cls = "form-msg" + (message?.type ? ` ${message.type}` : "");
  return (
    <p className={cls} role="status">
      {message?.text || ""}
    </p>
  );
}
