import { sampleReactions, type Reaction } from "../data/comments";
import { useStoredState } from "./useStoredState";

const reactions: { id: Reaction; label: string; emoji: string }[] = [
  { id: "upvote", label: "Upvote", emoji: "👍" },
  { id: "funny", label: "Funny", emoji: "😝" },
  { id: "love", label: "Love", emoji: "😍" },
  { id: "surprised", label: "Surprised", emoji: "😯" },
  { id: "angry", label: "Angry", emoji: "😤" },
  { id: "sad", label: "Sad", emoji: "😥" },
];

/** One reaction per visitor; picking it again takes it back. */
export function EpisodeReactions({ episodeNumber }: { episodeNumber: number }) {
  const [selected, setSelected] = useStoredState<Reaction | null>(`sherri-reaction-${episodeNumber}`, null);
  const countFor = (id: Reaction) => sampleReactions[id] + (selected === id ? 1 : 0);
  const total = reactions.reduce((sum, { id }) => sum + countFor(id), 0);

  return (
    <section aria-labelledby="reactions-title" className="flex flex-col items-center gap-[16px] text-center">
      <div>
        <h2 id="reactions-title" className="font-['Inter:Bold',sans-serif] font-bold text-[16px] leading-[22px] text-[#222]">
          What do you think?
        </h2>
        <p aria-live="polite" className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[22px] text-[#383838]">
          {total} {total === 1 ? "Response" : "Responses"}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-x-[12px] gap-y-[16px]">
        {reactions.map(({ id, label, emoji }) => {
          const isSelected = selected === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(isSelected ? null : id)}
              className="group flex flex-col items-center gap-[8px] outline-none"
            >
              <span
                className={`flex items-center gap-[7px] h-[37px] px-[12px] rounded-[4px] border transition-colors group-focus-visible:ring-2 group-focus-visible:ring-[#222] group-focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-[#e4fafc] border-[#1f9bc1] text-[#197c9a]"
                    : "bg-white border-[#d3d3d3] text-[#222] group-hover:bg-[#e4fafc]"
                }`}
              >
                <span aria-hidden="true" className="text-[21px] leading-none">
                  {emoji}
                </span>
                <span className="font-['Inter:Regular',sans-serif] font-normal text-[14px] leading-[18px]">{label}</span>
              </span>
              <span
                className={`font-['Inter:Regular',sans-serif] font-normal text-[14px] leading-[19px] ${
                  isSelected ? "text-[#197c9a]" : "text-[#383838]"
                }`}
              >
                {countFor(id)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
