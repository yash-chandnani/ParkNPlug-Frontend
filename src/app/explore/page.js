import { Suspense } from "react";
import BrowseView from "@/components/browse/BrowseView";

export const metadata = { title: "Find parking" };

export default function ExplorePage() {
  return (
    <Suspense>
      <BrowseView key="parking" mode="parking" />
    </Suspense>
  );
}
