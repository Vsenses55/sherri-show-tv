import { EpisodesSection } from "./components/EpisodesSection";
import { PageLayout } from "./components/PageLayout";
import { episodes } from "./data/episodes";

export default function EpisodesPage() {
  return (
    <PageLayout>
      <EpisodesSection title="Episodes" headingLevel="h1" episodes={episodes} />
    </PageLayout>
  );
}
