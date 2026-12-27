import { format, parseISO } from "date-fns";
import { Link, useNavigate, useParams } from "react-router";
import { Button } from "./components/Button";
import { ComingUpModule } from "./components/ComingUpModule";
import { EpisodeComments } from "./components/EpisodeComments";
import { EpisodeReactions } from "./components/EpisodeReactions";
import { EpisodesSection } from "./components/EpisodesSection";
import { PageLayout } from "./components/PageLayout";
import { VideoPlayer } from "./components/VideoPlayer";
import { episodes, type Episode } from "./data/episodes";
import imgClip1 from "figma:asset/8e5afd825e1d9b76c5381dda48e9a5db0a5036c0.png";
import imgClip2 from "figma:asset/079411edfc2f9fe7e3f757241228f4d38dca6722.png";
import imgClip3 from "figma:asset/a169325861e396654fac824f407555a0cb3bd6d4.png";
import imgAd from "figma:asset/ad80e4c0437926baeb2a05dfec3bf8c0a6f71ae9.png";

const RECENT_COUNT = 4;

// The episode itself first, then its clips.
function getVideos(episode: Episode) {
  return [episode.imageUrl, imgClip1, imgClip2, imgClip3].map((image, index) => ({
    id: index + 1,
    thumbnail: image,
    mainImage: image,
    title: index === 0 ? `Episode ${episode.number}` : `Episode ${episode.number}, clip ${index}`,
  }));
}

function getRecentEpisodes(current: Episode) {
  return episodes
    .filter((episode) => episode !== current)
    .slice(0, RECENT_COUNT)
    .map((episode) => ({
      imageUrl: episode.imageUrl,
      date: format(parseISO(episode.airDate), "EEE, MMMM d"),
      guestName: episode.guest,
      to: `/episodes/${episode.number}`,
    }));
}

export default function EpisodeDetailPage() {
  const { episodeNumber } = useParams();
  const navigate = useNavigate();
  const episode = episodes.find((item) => String(item.number) === episodeNumber);

  if (!episode) {
    return (
      <PageLayout>
        <section className="px-[16px] sm:px-[40px] py-[20px]">
          <div className="max-w-[1200px] mx-auto">
            <h1 className="font-['Inter:Black',sans-serif] font-black text-[24px] leading-[28px] min-[834px]:text-[28px] min-[834px]:leading-[30px] text-[#222] uppercase">
              We couldn't find that episode
            </h1>
          </div>
        </section>
        <EpisodesSection title="Episodes" episodes={episodes} />
      </PageLayout>
    );
  }

  return (
    // The key resets the player and comments when moving between episodes
    <PageLayout key={episode.number} showAbout={false}>
      <section className="px-[16px] sm:px-[40px]">
        <div className="max-w-[1200px] mx-auto">
          <VideoPlayer videos={getVideos(episode)} />
        </div>
      </section>

      <section className="px-[16px] sm:px-[40px] py-[40px] sm:py-[60px]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_349px] gap-x-[44px] min-[1376px]:gap-x-[60px] gap-y-[60px] items-start">
          <div className="flex flex-col gap-[48px] min-w-0">
            <article className="flex flex-col gap-[24px]">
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
                <time
                  dateTime={episode.airDate}
                  className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#222] uppercase"
                >
                  {format(parseISO(episode.airDate), "MMM d, yyyy")}
                </time>
              </div>
              {episode.story.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-['Inter:Regular',sans-serif] font-normal text-[16px] leading-[24px] text-[#383838] max-w-[705px]"
                >
                  {paragraph}
                </p>
              ))}
            </article>

            <EpisodeReactions episodeNumber={episode.number} />
            <EpisodeComments episodeNumber={episode.number} />
          </div>

          <aside aria-label="Recent episodes" className="flex justify-center">
            <ComingUpModule
              title="Recent Episodes"
              items={getRecentEpisodes(episode)}
              adImageUrl={imgAd}
              footer={
                <Button className="w-full" onClick={() => navigate("/episodes")}>
                  More episodes
                </Button>
              }
            />
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
