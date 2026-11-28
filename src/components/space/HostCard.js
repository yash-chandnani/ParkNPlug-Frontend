export default function HostCard({ host }) {
  return (
    <div className="side-card">
      <div className="host-avatar">{(host || "P").slice(0, 1)}</div>
      <span className="mono">Listed by</span>
      <h3>{host}</h3>
      <p>Replies to enquiries directly. ParkNPlug takes no commission from either side.</p>
    </div>
  );
}
