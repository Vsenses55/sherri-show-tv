import { useEffect, useRef, useState, type MouseEvent, type ReactElement } from "react";
import { formatDistanceToNowStrict } from "date-fns";
import { sampleComments, sampleRecommends, type EpisodeComment } from "../data/comments";
import { Button } from "./Button";
import { CommentIcon } from "./CommentIcons";
import { useStoredState } from "./useStoredState";

type Sort = "newest" | "oldest" | "top";
type Votes = Partial<Record<string, 1 | -1>>;

const MAX_LENGTH = 1000;
// Conversations shown at first, and added by each click on More Comments
const PAGE_SIZE = 3;
const REGULAR = "font-['Inter:Regular',sans-serif] font-normal";
const BOLD = "font-['Inter:Bold',sans-serif] font-bold";
const FOCUS = "rounded-[2px] outline-none focus-visible:ring-2 focus-visible:ring-[#222] focus-visible:ring-offset-2";
const ACTION = `${BOLD} text-[12px] leading-[16px] text-[#646464] hover:text-[#222] transition-colors ${FOCUS}`;
const FIELD = `${REGULAR} block w-full bg-white border-2 border-[#e9e9e9] rounded-[4px] px-[12px] text-[16px] leading-[24px] text-[#222] placeholder:text-[#646464] outline-none focus:border-[#43bbcf] transition-colors`;

function initials(name: string) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1] : "";
  return ([...words[0]][0] + ([...last][0] ?? "")).toUpperCase();
}

/** Enough conversations to include the comment a shared link points to. */
function initialVisibleCount(comments: EpisodeComment[]) {
  let target = comments.find((comment) => `#${comment.id}` === window.location.hash);
  while (target?.parentId) {
    const { parentId } = target;
    target = comments.find((comment) => comment.id === parentId);
  }
  if (!target) return PAGE_SIZE;
  const { createdAt } = target;
  const position = comments.filter((comment) => !comment.parentId && comment.createdAt >= createdAt).length;
  return Math.max(PAGE_SIZE, position);
}

function timeAgo(time: number) {
  return Date.now() - time < 60_000 ? "just now" : formatDistanceToNowStrict(time, { addSuffix: true });
}

function Avatar({ name }: { name?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`${BOLD} shrink-0 size-[36px] min-[834px]:size-[49px] rounded-[4px] overflow-hidden bg-[#e9e9e9] flex items-center justify-center text-[14px] min-[834px]:text-[18px] text-[#646464]`}
    >
      {name?.trim() ? (
        initials(name)
      ) : (
        <svg className="block size-full" viewBox="0 0 48 48" fill="#7a7a7a">
          <circle cx="24" cy="18" r="9" />
          <path d="M3 48C5 36 13 30.5 24 30.5S43 36 45 48Z" />
        </svg>
      )}
    </div>
  );
}

function ShareButton({ hash = "", children }: { hash?: string; children: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href.split("#")[0] + hash;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <button type="button" onClick={share} className={ACTION}>
      <span aria-live="polite">{copied ? "Link copied" : children}</span>
    </button>
  );
}

interface CommentFormProps {
  name: string;
  onNameChange: (name: string) => void;
  onSubmit: (text: string) => void;
  onCancel: () => void;
  replyTo?: string;
}

function CommentForm({ name, onNameChange, onSubmit, onCancel, replyTo }: CommentFormProps) {
  const [text, setText] = useState("");
  const canPost = Boolean(name.trim() && text.trim());

  return (
    <form
      className="flex flex-col gap-[8px]"
      onSubmit={(event) => {
        event.preventDefault();
        if (canPost) onSubmit(text.trim());
      }}
    >
      <textarea
        autoFocus
        aria-label={replyTo ? `Reply to ${replyTo}` : "Your comment"}
        placeholder={replyTo ? `Reply to ${replyTo}…` : "Join the discussion…"}
        maxLength={MAX_LENGTH}
        rows={3}
        value={text}
        onChange={(event) => setText(event.target.value)}
        className={`${FIELD} py-[10px] resize-y min-h-[96px]`}
      />
      <input
        type="text"
        aria-label="Your name"
        placeholder="Your name"
        autoComplete="name"
        maxLength={40}
        value={name}
        onChange={(event) => onNameChange(event.target.value)}
        className={`${FIELD} h-[47px]`}
      />
      <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px]">
        <Button type="submit" disabled={!canPost} className="px-[28px]! py-[14px]!">
          Post
        </Button>
        <button type="button" onClick={onCancel} className={ACTION}>
          Cancel
        </button>
        <p className={`${REGULAR} text-[12px] leading-[16px] text-[#646464]`}>
          Preview feature: comments are saved in this browser only.
        </p>
      </div>
    </form>
  );
}

export function EpisodeComments({ episodeNumber }: { episodeNumber: number }) {
  const [myComments, setMyComments] = useStoredState<EpisodeComment[]>(`sherri-comments-${episodeNumber}`, []);
  const [votes, setVotes] = useStoredState<Votes>(`sherri-votes-${episodeNumber}`, {});
  const [recommended, setRecommended] = useStoredState(`sherri-recommend-${episodeNumber}`, false);
  const [name, setName] = useStoredState("sherri-comment-name", "");
  const [sort, setSort] = useState<Sort>("newest");
  // Which form is open: a new comment, or a reply to the comment with this id
  const [openForm, setOpenForm] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const comments = [...sampleComments, ...myComments];
  const [visibleCount, setVisibleCount] = useState(() => initialVisibleCount(comments));
  // Comments whose replies are hidden
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const scoreOf = (comment: EpisodeComment): number => votes[comment.id] ?? 0;
  const compare = (a: EpisodeComment, b: EpisodeComment) => {
    if (sort === "oldest") return a.createdAt - b.createdAt;
    if (sort === "top" && scoreOf(a) !== scoreOf(b)) return scoreOf(b) - scoreOf(a);
    return b.createdAt - a.createdAt;
  };

  // Shared links: go to the comment, then again once images above it have loaded and shifted the page
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const scrollToTarget = () => {
      if (id) listRef.current?.querySelector(`#${CSS.escape(id)}`)?.scrollIntoView();
    };
    scrollToTarget();
    if (document.readyState === "complete") return;
    window.addEventListener("load", scrollToTarget);
    return () => window.removeEventListener("load", scrollToTarget);
  }, []);

  const threads = comments.filter((comment) => !comment.parentId).sort(compare);

  const focusComment = (id: string, preventScroll = true) => {
    requestAnimationFrame(() => {
      listRef.current?.querySelector<HTMLElement>(`#${id}`)?.focus({ preventScroll });
    });
  };

  const showMore = () => {
    const firstNew = threads[visibleCount];
    setVisibleCount(visibleCount + PAGE_SIZE);
    if (firstNew) focusComment(firstNew.id);
  };

  const countReplies = (id: string): number =>
    comments
      .filter((comment) => comment.parentId === id)
      .reduce((total, reply) => total + 1 + countReplies(reply.id), 0);

  const toggleReplies = (id: string) => {
    setCollapsed(collapsed.includes(id) ? collapsed.filter((item) => item !== id) : [...collapsed, id]);
  };

  // Clicking anywhere on a comment works too, except on its controls or while selecting text
  const handleCommentClick = (event: MouseEvent<HTMLElement>, id: string) => {
    if ((event.target as HTMLElement).closest("button, a, form")) return;
    if (window.getSelection()?.toString()) return;
    toggleReplies(id);
  };

  const post = (text: string, parentId?: string) => {
    const id = `comment-${Date.now()}`;
    setMyComments([...myComments, { id, author: name.trim(), text, createdAt: Date.now(), parentId, isMine: true }]);
    setOpenForm(null);
    if (parentId) {
      setCollapsed(collapsed.filter((item) => item !== parentId));
    } else {
      setSort("newest");
      setVisibleCount(visibleCount + 1);
    }
    focusComment(id, !parentId);
  };

  const remove = (id: string) => {
    // Replies to a deleted comment go with it
    const removed = new Set([id]);
    myComments.forEach((comment) => {
      if (comment.parentId && removed.has(comment.parentId)) removed.add(comment.id);
    });
    setMyComments(myComments.filter((comment) => !removed.has(comment.id)));
  };

  const vote = (id: string, value: 1 | -1) => {
    const { [id]: current, ...others } = votes;
    setVotes(current === value ? others : { ...others, [id]: value });
  };

  const renderThread = (comment: EpisodeComment, depth: number, parent?: EpisodeComment): ReactElement[] => {
    const replies = comments
      .filter((item) => item.parentId === comment.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    const score = scoreOf(comment);
    const replyCount = countReplies(comment.id);
    const isCollapsed = collapsed.includes(comment.id);
    const indent = ["", "pl-[24px] min-[834px]:pl-[60px]", "pl-[36px] min-[834px]:pl-[83px]"][Math.min(depth, 2)];

    return [
      <article
        key={comment.id}
        id={comment.id}
        tabIndex={-1}
        onClick={replyCount > 0 ? (event) => handleCommentClick(event, comment.id) : undefined}
        className={`flex gap-[11px] outline-none scroll-mt-[24px] ${replyCount > 0 ? "cursor-pointer" : ""} ${indent}`}
      >
        <Avatar name={comment.author} />
        <div className="flex-1 min-w-0 flex flex-col gap-[4px]">
          <div className="flex flex-wrap items-center gap-x-[6px] text-[12px] leading-[19px] text-[#646464]">
            <span className={`${BOLD} text-[#197c9a] wrap-anywhere`}>{comment.author}</span>
            {parent && (
              <span className={`${BOLD} inline-flex items-center gap-[4px] wrap-anywhere`}>
                <CommentIcon name="reply" />
                <span className="sr-only">in reply to</span>
                {parent.author}
              </span>
            )}
            <span className={REGULAR}>• {timeAgo(comment.createdAt)}</span>
          </div>
          <p className={`${REGULAR} text-[16px] leading-[24px] text-[#383838] max-w-[632px] whitespace-pre-wrap wrap-anywhere`}>
            {comment.text}
          </p>
          <div className="flex flex-wrap items-center gap-x-[8px] gap-y-[4px] pt-[8px] text-[#646464]">
            <button
              type="button"
              aria-label="Upvote comment"
              aria-pressed={score === 1}
              onClick={() => vote(comment.id, 1)}
              className={`p-[6px] -m-[2px] hover:text-[#222] ${FOCUS} ${score === 1 ? "text-[#197c9a]" : ""}`}
            >
              <CommentIcon name="up" className="scale-140" />
            </button>
            {score !== 0 && <span className={`${BOLD} text-[12px] leading-[16px]`}>{score}</span>}
            <span aria-hidden="true" className="w-[2px] h-[13px] bg-[#d3d3d3]" />
            <button
              type="button"
              aria-label="Downvote comment"
              aria-pressed={score === -1}
              onClick={() => vote(comment.id, -1)}
              className={`p-[6px] -m-[2px] hover:text-[#222] ${FOCUS} ${score === -1 ? "text-[#197c9a]" : ""}`}
            >
              <CommentIcon name="down" className="scale-140" />
            </button>
            <span aria-hidden="true">•</span>
            <button type="button" onClick={() => setOpenForm(comment.id)} className={ACTION}>
              Reply
            </button>
            <span aria-hidden="true">•</span>
            {comment.isMine ? (
              <button type="button" onClick={() => remove(comment.id)} className={ACTION}>
                Delete
              </button>
            ) : (
              <ShareButton hash={`#${comment.id}`}>Share ›</ShareButton>
            )}
            {replyCount > 0 && (
              <>
                <span aria-hidden="true">•</span>
                <button
                  type="button"
                  aria-expanded={!isCollapsed}
                  onClick={() => toggleReplies(comment.id)}
                  className={`${ACTION} flex items-center gap-[4px] text-[#197c9a]!`}
                >
                  {isCollapsed ? "Show" : "Hide"} {replyCount} {replyCount === 1 ? "reply" : "replies"}
                  <CommentIcon name={isCollapsed ? "down" : "up"} className="scale-140" />
                </button>
              </>
            )}
          </div>
          {openForm === comment.id && (
            <div className="pt-[12px]">
              <CommentForm
                name={name}
                onNameChange={setName}
                onSubmit={(text) => post(text, comment.id)}
                onCancel={() => setOpenForm(null)}
                replyTo={comment.author}
              />
            </div>
          )}
        </div>
      </article>,
      ...(isCollapsed ? [] : replies.flatMap((reply) => renderThread(reply, depth + 1, comment))),
    ];
  };

  return (
    <section aria-label="Comments">
      {/* Title row */}
      <div className={`${BOLD} flex items-stretch justify-between gap-[16px] border-b-[3px] border-[#e9e9e9] text-[14px] leading-[19px] text-[#646464]`}>
        <div className="flex gap-[24px]">
          <h2 className={`${BOLD} text-[14px] leading-[19px] text-[#222] py-[8px] -mb-[3px] border-b-[3px] border-[#1f9bc1]`}>
            {comments.length} Comments
          </h2>
          <p className="py-[8px] hidden min-[480px]:block">Sherri Show</p>
        </div>
        <button
          type="button"
          onClick={() => setOpenForm("new")}
          className={`flex items-center gap-[6px] min-w-0 hover:text-[#222] transition-colors ${FOCUS}`}
        >
          <CommentIcon name="bubble" />
          <span className={`${BOLD} text-[14px] leading-[19px] truncate max-w-[160px]`}>{name.trim() || "Guest"}</span>
          <CommentIcon name="down" />
        </button>
      </div>

      {/* Recommend, share and sort */}
      <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px] py-[14px] text-[#646464]">
        <button
          type="button"
          aria-pressed={recommended}
          onClick={() => setRecommended(!recommended)}
          className={`${ACTION} flex items-center gap-[5px]`}
        >
          <CommentIcon name="heart" filled={recommended} className="text-[#fe3b84]" />
          Recommend
          <span className="bg-[#e9e9e9] rounded-[3px] px-[5px] py-[2px] text-[11px] leading-[14px] text-[#4e4e4e]">
            {sampleRecommends + (recommended ? 1 : 0)}
          </span>
        </button>
        <div className="flex items-center gap-[5px]">
          <CommentIcon name="share" />
          <ShareButton>Share</ShareButton>
        </div>
        <label className={`${BOLD} relative flex items-center gap-[4px] ml-auto text-[12px] leading-[16px]`}>
          Sort by
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className={`appearance-none bg-transparent pr-[16px] cursor-pointer hover:text-[#222] ${FOCUS}`}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="top">Top</option>
          </select>
          <CommentIcon name="down" className="absolute right-0 pointer-events-none" />
        </label>
      </div>

      {/* New comment */}
      <div className="flex gap-[11px]">
        <Avatar name={name} />
        <div className="flex-1 min-w-0">
          {openForm === "new" ? (
            <CommentForm name={name} onNameChange={setName} onSubmit={(text) => post(text)} onCancel={() => setOpenForm(null)} />
          ) : (
            <button
              type="button"
              onClick={() => setOpenForm("new")}
              className={`${REGULAR} w-full h-[49px] px-[12px] text-left text-[16px] leading-[24px] text-[#646464] border-2 border-[#e9e9e9] rounded-[4px] cursor-text hover:border-[#43bbcf] focus-visible:border-[#43bbcf] outline-none transition-colors`}
            >
              Join the discussion…
            </button>
          )}
        </div>
      </div>

      <div ref={listRef} className="flex flex-col gap-[24px] pt-[32px] pb-[24px]">
        {threads.slice(0, visibleCount).flatMap((comment) => renderThread(comment, 0))}
      </div>

      {visibleCount < threads.length && (
        <button
          type="button"
          onClick={showMore}
          className="block w-full h-[50px] mb-[45px] rounded-[4px] border border-[#7a7a7a] bg-white hover:bg-[#e4fafc] transition-colors font-['Inter:Black',sans-serif] font-black text-[14px] leading-[16px] text-[#646464] uppercase outline-none focus-visible:ring-2 focus-visible:ring-[#222] focus-visible:ring-offset-2"
        >
          More comments
        </button>
      )}

      <div className={`${REGULAR} flex flex-wrap gap-x-[18px] gap-y-[8px] pt-[16px] border-t-[3px] border-[#e9e9e9] text-[13px] leading-[18px] text-[#646464]`}>
        <a href="#stay-connected" className={`flex items-center gap-[4px] hover:text-[#222] transition-colors ${FOCUS}`}>
          <CommentIcon name="email" />
          Subscribe via Email
        </a>
        <button type="button" className={`${REGULAR} flex items-center gap-[4px] text-[13px] leading-[18px] hover:text-[#222] transition-colors ${FOCUS}`}>
          <CommentIcon name="feed" />
          Do Not Sell My Data
        </button>
      </div>
    </section>
  );
}
