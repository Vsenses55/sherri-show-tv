import { Link } from "react-router";
import arrowSvgPaths from "@/imports/svg-5l8knh41tw";
import type { Episode } from "../data/episodes";

/** The whole card is clickable; the title holds the real link. */
export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <article className="group relative flex flex-col gap-[16px] items-start w-full rounded-[10px] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-[#222]">
      <div className="w-full aspect-[364/205] overflow-hidden rounded-[10px] bg-[#222]">
        <img
          alt=""
          loading="lazy"
          className="block size-full object-cover transition-transform group-hover:scale-105"
          src={episode.imageUrl}
        />
      </div>
      <h3 className="font-['Inter:Black',sans-serif] font-black text-[18px] leading-[22px] text-[#222] uppercase">
        <Link
          to={`/episodes/${episode.number}`}
          className="outline-none after:absolute after:inset-0 after:content-['']"
        >
          {episode.title}
        </Link>
      </h3>
      <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#383838]">
        {episode.description}
      </p>
      {/* Same look as the "text-arrow" Button, which can't be nested in a link */}
      <div className="inline-flex items-center justify-between w-[132px] pb-[6px] border-b border-[#222] text-[#222] group-hover:border-[#fe3b84] group-hover:text-[#fe3b84] transition-colors">
        <p className="font-['Inter:Black',sans-serif] font-black text-[14px] leading-[16px] uppercase whitespace-nowrap">
          Episode {episode.number}
        </p>
        <svg
          aria-hidden="true"
          className="block shrink-0 w-[18.324px] h-[8.654px]"
          fill="none"
          viewBox="0 0 18.324 8.65399"
        >
          <path d={arrowSvgPaths.p3f77b100} fill="currentColor" />
        </svg>
      </div>
    </article>
  );
}
