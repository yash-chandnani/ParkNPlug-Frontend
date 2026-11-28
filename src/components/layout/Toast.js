export default function Toast({ text, show }) {
  return (
    <div className={"toast" + (show ? " show" : "")} id="toast" role="status" aria-live="polite">
      {text}
    </div>
  );
}
