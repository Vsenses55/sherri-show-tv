import episode77 from "@/assets/episodes/episode-77.jpg";
import episode76 from "@/assets/episodes/episode-76.jpg";
import episode75 from "@/assets/episodes/episode-75.jpg";
import episode74 from "@/assets/episodes/episode-74.jpg";
import episode73 from "@/assets/episodes/episode-73.jpg";
import episode72 from "@/assets/episodes/episode-72.jpg";
import episode71 from "@/assets/episodes/episode-71.jpg";
import episode70 from "@/assets/episodes/episode-70.jpg";
import episode69 from "@/assets/episodes/episode-69.jpg";
import episode68 from "@/assets/episodes/episode-68.jpg";
import episode67 from "@/assets/episodes/episode-67.jpg";

export interface Episode {
  /** Also the URL: /episodes/77 */
  number: number;
  title: string;
  airDate: string;
  description: string;
  /** 16:9 still, used on the card and in the player */
  imageUrl: string;
}

// Placeholder copy from the Figma design. Replace per episode as content arrives.
const TITLE = "Show topic headline and description goes here";
const DESCRIPTION =
  "Quisque accumsan cursus consequat. Morbimattis, odio eu ornare ultricies, mi dolor dapibus massa, vel hendrerit ligula magna vel lorem. Suspendisse interdum finibus purus, eu vulputate orci consectetur ac.";

/** All episodes, newest first. Both episode pages read from this list. */
export const episodes: Episode[] = [
  {
    number: 77,
    title: "The show episode title with an extra long headline",
    airDate: "Sept 21, 2022",
    description: DESCRIPTION,
    imageUrl: episode77,
  },
  { number: 76, title: TITLE, airDate: "Sept 20, 2022", description: DESCRIPTION, imageUrl: episode76 },
  { number: 75, title: TITLE, airDate: "Sept 19, 2022", description: DESCRIPTION, imageUrl: episode75 },
  { number: 74, title: TITLE, airDate: "Sept 16, 2022", description: DESCRIPTION, imageUrl: episode74 },
  { number: 73, title: TITLE, airDate: "Sept 15, 2022", description: DESCRIPTION, imageUrl: episode73 },
  { number: 72, title: TITLE, airDate: "Sept 14, 2022", description: DESCRIPTION, imageUrl: episode72 },
  { number: 71, title: TITLE, airDate: "Sept 13, 2022", description: DESCRIPTION, imageUrl: episode71 },
  { number: 70, title: TITLE, airDate: "Sept 12, 2022", description: DESCRIPTION, imageUrl: episode70 },
  { number: 69, title: TITLE, airDate: "Sept 9, 2022", description: DESCRIPTION, imageUrl: episode69 },
  { number: 68, title: TITLE, airDate: "Sept 8, 2022", description: DESCRIPTION, imageUrl: episode68 },
  { number: 67, title: TITLE, airDate: "Sept 7, 2022", description: DESCRIPTION, imageUrl: episode67 },
];
