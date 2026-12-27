// Line icons from the Figma comments module. They take the text color around them.
const icons = {
  bubble: {
    size: 19,
    width: 1.425,
    filled: true,
    path: "M9.5 1.58333C8.19659 1.60479 6.91865 1.94777 5.77966 2.58182C4.64067 3.21588 3.67587 4.12138 2.97095 5.21793C2.26602 6.31448 1.84279 7.56813 1.73883 8.86756C1.63486 10.167 1.85339 11.472 2.375 12.6667L0.791666 17.4167L6.33333 15.8333C7.3984 16.5879 8.6335 17.0674 9.92869 17.2291C11.2239 17.3909 12.539 17.2299 13.7569 16.7604C14.9748 16.291 16.0578 15.5278 16.9094 14.5386C17.761 13.5494 18.3548 12.365 18.6379 11.0908C18.9211 9.81666 18.8848 8.49225 18.5323 7.23549C18.1798 5.97874 17.522 4.82864 16.6175 3.88758C15.7131 2.94651 14.5899 2.24369 13.3481 1.84167C12.1063 1.43964 10.7844 1.3509 9.5 1.58333Z",
  },
  down: { size: 10, width: 0.75, path: "M2.08333 3.75L5 6.25L7.91667 3.75" },
  up: { size: 10, width: 0.75, path: "M2.08333 6.25L5 3.75L7.91667 6.25" },
  heart: {
    size: 13,
    width: 0.975,
    path: "M6.5 11.375L2.05833 6.825C-0.541667 4.225 2.70833 0.975 5.30833 3.575L6.5 4.76667L7.69167 3.575C10.2917 0.975 13.5417 4.225 10.9417 6.825L6.5 11.375Z",
  },
  share: {
    size: 15,
    width: 1.125,
    path: "M12.5 8.125V12.5H1.875V5H5M8.75 1.875L13.125 5L8.75 8.125V5.625C5.625 5.625 3.75 7.5 2.5 10C2.5 6.25 5 3.75 8.75 3.75V1.875Z",
  },
  reply: {
    size: 11,
    width: 0.825,
    filled: true,
    path: "M4.125 2.29167L0.916667 5.5L4.125 8.70833V6.875H5.5C7.79167 6.875 9.16667 7.79167 10.0833 8.70833C9.625 5.5 7.33333 4.125 5.5 4.125H4.125V2.29167Z",
  },
  email: {
    size: 15,
    width: 1.125,
    path: "M13.75 11.875V3.125H1.25V11.875H13.75ZM1.25 3.125L7.5 8.125L13.75 3.125M13.75 11.875L9.375 6.875M1.25 11.875L5.625 6.875",
  },
  feed: {
    size: 15,
    width: 1.125,
    path: "M2.5 11.875H2.8125M1.875 6.875C3.5326 6.875 5.12231 7.53348 6.29442 8.70558C7.46652 9.87769 8.125 11.4674 8.125 13.125M1.875 2.5C3.27029 2.5 4.65193 2.77482 5.94101 3.30878C7.2301 3.84274 8.40139 4.62537 9.38801 5.61199C10.3746 6.59861 11.1573 7.7699 11.6912 9.05899C12.2252 10.3481 12.5 11.7297 12.5 13.125",
  },
} satisfies Record<string, { size: number; width: number; path: string; filled?: boolean }>;

interface CommentIconProps {
  name: keyof typeof icons;
  filled?: boolean;
  className?: string;
}

export function CommentIcon({ name, filled, className = "" }: CommentIconProps) {
  const icon: { size: number; width: number; path: string; filled?: boolean } = icons[name];
  return (
    <svg
      aria-hidden="true"
      className={`block shrink-0 ${className}`}
      width={icon.size}
      height={icon.size}
      viewBox={`0 0 ${icon.size} ${icon.size}`}
      fill={(filled ?? icon.filled) ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={icon.width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icon.path} />
    </svg>
  );
}
