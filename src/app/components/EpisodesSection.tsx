import { useState } from "react";
import { Button } from "./Button";
import { EpisodeCard } from "./EpisodeCard";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";
import type { Episode } from "../data/episodes";
import imgAd from "figma:asset/23a5fd6b78147c67649898644dbee84fb30eba70.png";

// Two cards beside the ad, then one full row of three.
const INITIAL_COUNT = 5;
const LOAD_MORE_COUNT = 6;

interface EpisodesSectionProps {
  title: string;
  episodes: Episode[];
  headingLevel?: "h1" | "h2";
  /** Defaults to showing every episode in place. */
  onSeeMoreClick?: () => void;
}

export function EpisodesSection({ title, episodes, headingLevel, onSeeMoreClick }: EpisodesSectionProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const hasMore = visibleCount < episodes.length;
  const visible = episodes.slice(0, visibleCount);

  // Cards reveal one by one: the grid is taller than a phone screen, so
  // revealing it as a single block could leave it hidden.
  const renderCard = (episode: Episode) => (
    <ScrollReveal key={episode.number}>
      <EpisodeCard episode={episode} />
    </ScrollReveal>
  );

  return (
    <section className="px-[16px] sm:px-[40px] py-[40px] sm:py-[60px] bg-white">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-[32px] min-[834px]:gap-[48px]">
        <SectionHeader
          title={title}
          headingLevel={headingLevel}
          showSeeMore={Boolean(onSeeMoreClick) || hasMore}
          onSeeMoreClick={onSeeMoreClick ?? (() => setVisibleCount(episodes.length))}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[24px] gap-y-[48px]">
          {visible.slice(0, 2).map(renderCard)}

          {/* Ad: fills one grid cell, so rows stay even at 2 and 3 columns */}
          <div className="flex justify-center items-start lg:justify-end">
            <img src={imgAd} alt="Advertisement" width={300} height={250} className="block max-w-full h-auto" />
          </div>

          {visible.slice(2).map(renderCard)}
        </div>

        {hasMore && (
          <div className="flex justify-center">
            <Button onClick={() => setVisibleCount((count) => count + LOAD_MORE_COUNT)}>Load more</Button>
          </div>
        )}
      </div>
    </section>
  );
}
