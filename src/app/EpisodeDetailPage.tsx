import { Link, useNavigate, useParams } from "react-router";
import { EpisodesSection } from "./components/EpisodesSection";
import { PageLayout } from "./components/PageLayout";
import { VideoPlayer } from "./components/VideoPlayer";
import { episodes, type Episode } from "./data/episodes";
import imgClip1 from "figma:asset/8e5afd825e1d9b76c5381dda48e9a5db0a5036c0.png";
import imgClip2 from "figma:asset/079411edfc2f9fe7e3f757241228f4d38dca6722.png";
import imgClip3 from "figma:asset/a169325861e396654fac824f407555a0cb3bd6d4.png";

// The episode itself first, then its clips.
function getVideos(episode: Episode) {
  return [episode.imageUrl, imgClip1, imgClip2, imgClip3].map((image, index) => ({
    id: index + 1,
    thumbnail: image,
    mainImage: image,
    title: index === 0 ? `Episode ${episode.number}` : `Episode ${episode.number}, clip ${index}`,
  }));
}

export default function EpisodeDetailPage() {
  const { episodeNumber } = useParams();
  const navigate = useNavigate();
  const episode = episodes.find((item) => String(item.number) === episodeNumber);

  return (
    // The key resets the player and episode list when moving between episodes
    <PageLayout key={episodeNumber}>
      {episode ? (
        <>
          <section className="px-[16px] sm:px-[40px]">
            <div className="max-w-[1200px] mx-auto">
              <VideoPlayer videos={getVideos(episode)} />
            </div>
          </section>

          <section className="px-[16px] sm:px-[40px] pt-[40px] sm:pt-[60px] pb-[20px]">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-[24px]">
              <div className="flex flex-col gap-[8px] items-start">
                <Link
                  to="/episodes"
                  className="font-['Inter:Black',sans-serif] font-black text-[14px] leading-[16px] text-[#222] uppercase hover:text-[#fe3b84] transition-colors"
                >
                  Episodes
                </Link>
                <h1 className="font-['Inter:Black',sans-serif] font-black text-[24px] leading-[28px] min-[834px]:text-[28px] min-[834px]:leading-[30px] text-[#222] uppercase max-w-[569px]">
                  {episode.title}
                </h1>
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#222] uppercase">
                  {episode.airDate}
                </p>
              </div>
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#383838] max-w-[705px]">
                {episode.description}
              </p>
            </div>
          </section>
        </>
      ) : (
        <section className="px-[16px] sm:px-[40px] py-[20px]">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="font-['Inter:Black',sans-serif] font-black text-[24px] leading-[28px] min-[834px]:text-[28px] min-[834px]:leading-[30px] text-[#222] uppercase">
              We couldn't find that episode
            </h1>
          </div>
        </section>
      )}

      <EpisodesSection
        title="Past Episodes"
        episodes={episodes.filter((item) => item !== episode)}
        onSeeMoreClick={() => navigate("/episodes")}
      />
    </PageLayout>
  );
}
