import EmptyState from "@/components/ui/EmptyState";

export default function NotFound() {
  return (
    <section className="view">
      <div className="wrap detail-wrap">
        <EmptyState title="This page is not here." text="Browse the spaces listed in Ahmedabad." href="/explore" linkLabel="Find parking" />
      </div>
    </section>
  );
}
