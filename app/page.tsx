import { Suspense } from "react";
import BrowseView from "@/components/BrowseView";

export default function HomePage() {
  // BrowseView reads the URL with useSearchParams, and Next.js requires
  // that kind of component to sit inside <Suspense>.
  return (
    <Suspense fallback={null}>
      <BrowseView />
    </Suspense>
  );
}
