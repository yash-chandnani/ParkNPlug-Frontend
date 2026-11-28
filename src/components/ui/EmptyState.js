import Button from "./Button";

/** Empty / message block. Pass href+linkLabel for a link, or action for a custom button. */
export default function EmptyState({ title, text, href, linkLabel, action, hidden }) {
  return (
    <div className="empty" hidden={hidden}>
      <h3>{title}</h3>
      <p>{text}</p>
      {href ? (
        <Button variant="outline" href={href}>
          {linkLabel}
        </Button>
      ) : null}
      {action}
    </div>
  );
}
