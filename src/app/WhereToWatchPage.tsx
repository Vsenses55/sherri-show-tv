import { Listings } from "./components/Listings";
import { PageHero } from "./components/PageHero";
import { PageLayout } from "./components/PageLayout";
import { allListings } from "./data/listings";
import imgHero from "figma:asset/df29e7a17e5c07202e1d6419bfaea39bf89d27a1.png";

export default function WhereToWatchPage() {
  return (
    <PageLayout showBottomBanner>
      <PageHero title="Where to Watch" imageUrl={imgHero} />
      <section className="px-[16px] sm:px-[40px] py-[40px] sm:py-[60px]">
        <div className="max-w-[1200px] mx-auto">
          <Listings data={allListings} showStateFilter />
        </div>
      </section>
    </PageLayout>
  );
}
