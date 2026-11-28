import SpaceDetail from "@/components/space/SpaceDetail";
import { backendGet } from "@/lib/serverApi";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const space = /^[0-9a-f-]{36}$/i.test(id) ? await backendGet(`/spaces/${id}`) : null;
  return { title: space ? space.title : "Space" };
}

export default async function SpacePage({ params }) {
  const { id } = await params;
  return (
    <section className="view" id="view-space">
      <div className="wrap detail-wrap" aria-live="polite">
        <SpaceDetail id={id} />
      </div>
    </section>
  );
}
