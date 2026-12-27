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
  /** Year-month-day; the pages format it */
  airDate: string;
  /** Short text for the cards */
  description: string;
  /** Shown under the date in Recent Episodes */
  guest: string;
  /** Paragraphs for the episode page */
  story: string[];
  /** 16:9 still, used on the card and in the player */
  imageUrl: string;
}

// Placeholder copy from the Figma design. Replace per episode as content arrives.
const TITLE = "Show topic headline and description goes here";
const DESCRIPTION =
  "Quisque accumsan cursus consequat. Morbimattis, odio eu ornare ultricies, mi dolor dapibus massa, vel hendrerit ligula magna vel lorem. Suspendisse interdum finibus purus, eu vulputate orci consectetur ac.";
const GUEST = "Name of guest";
const STORY = [
  "Quisque accumsan cursus consequat. Morbimattis, odio eu ornare ultricies, mi dolor dapibus massa, vel hendrerit ligula magna vel lorem. Suspendisse interdum finibus purus, eu vulputate orci consectetur. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
];

/** All episodes, newest first. Both episode pages read from this list. */
export const episodes: Episode[] = [
  {
    number: 77,
    title: "The show episode title with an extra long headline",
    airDate: "2022-09-21",
    description: DESCRIPTION,
    guest: GUEST,
    story: STORY,
    imageUrl: episode77,
  },
  { number: 76, title: TITLE, airDate: "2022-09-20", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode76 },
  { number: 75, title: TITLE, airDate: "2022-09-19", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode75 },
  { number: 74, title: TITLE, airDate: "2022-09-16", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode74 },
  { number: 73, title: TITLE, airDate: "2022-09-15", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode73 },
  { number: 72, title: TITLE, airDate: "2022-09-14", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode72 },
  { number: 71, title: TITLE, airDate: "2022-09-13", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode71 },
  { number: 70, title: TITLE, airDate: "2022-09-12", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode70 },
  { number: 69, title: TITLE, airDate: "2022-09-09", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode69 },
  { number: 68, title: TITLE, airDate: "2022-09-08", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode68 },
  { number: 67, title: TITLE, airDate: "2022-09-07", description: DESCRIPTION, guest: GUEST, story: STORY, imageUrl: episode67 },
];
