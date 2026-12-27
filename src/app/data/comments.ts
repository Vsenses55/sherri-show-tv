export interface EpisodeComment {
  id: string;
  author: string;
  text: string;
  /** Milliseconds since 1970 */
  createdAt: number;
  parentId?: string;
  /** Written in this browser, so its author can delete it */
  isMine?: boolean;
}

export type Reaction = "upvote" | "funny" | "love" | "surprised" | "angry" | "sad";

const DAY = 24 * 60 * 60 * 1000;
const daysAgo = (days: number) => Date.now() - days * DAY;

const TEXT =
  "Lorem Ipsum is simply dummy text of the printing and typesetting Industry. Lorem Ipsum has been the Industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen";

// Placeholder conversation and counts from the Figma design, shown on every episode.
export const sampleComments: EpisodeComment[] = [
  { id: "sample-1", author: "Name Surname", text: TEXT, createdAt: daysAgo(20) },
  { id: "sample-2", author: "Name Surname", text: TEXT, createdAt: daysAgo(21) },
  { id: "sample-3", author: "Name Surname", text: TEXT, createdAt: daysAgo(22) },
  { id: "sample-4", author: "Name Surname", text: TEXT, createdAt: daysAgo(21), parentId: "sample-3" },
  { id: "sample-5", author: "Name Surname", text: TEXT, createdAt: daysAgo(20), parentId: "sample-4" },
];

export const sampleReactions: Record<Reaction, number> = {
  upvote: 2,
  funny: 0,
  love: 0,
  surprised: 0,
  angry: 0,
  sad: 1,
};

export const sampleRecommends = 24;
