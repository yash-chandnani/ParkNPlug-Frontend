/** Page frame for sign-in, register, verify and reset (uses the existing form styles). */
export default function AuthShell({ crumb, title, lead, children, aside }) {
  return (
    <section className="view auth-page">
      <div className="wrap auth-grid">
        <div className="auth-copy">
          <p className="crumb mono">{crumb}</p>
          <h1 className="auth-title">{title}</h1>
          {lead ? <p className="auth-lead">{lead}</p> : null}
          {aside}
        </div>
        <div className="sell-form-wrap auth-box">{children}</div>
      </div>
    </section>
  );
}
