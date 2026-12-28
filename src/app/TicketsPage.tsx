import { Accordion } from "./components/Accordion";
import { EventCalendar } from "./components/EventCalendar";
import { PageHero } from "./components/PageHero";
import { PageLayout } from "./components/PageLayout";
import imgHero from "figma:asset/df29e7a17e5c07202e1d6419bfaea39bf89d27a1.png";

// Placeholder answers are Lorem Ipsum until the real ticket policies are ready.
const PLACEHOLDER =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

const faqs = [
  {
    title: "How do I get tickets?",
    content: "Pick a date in the calendar above, then select Tickets next to the taping you'd like to attend.",
  },
  {
    title: "What if my taping is sold out?",
    content: "Try another date in the calendar. Some days have both a morning and an afternoon taping.",
  },
  { title: "Where is the show taped?", content: PLACEHOLDER },
  { title: "Is there an age requirement?", content: PLACEHOLDER },
];

export default function TicketsPage() {
  return (
    <PageLayout showAbout={false} showBottomBanner>
      <PageHero title="Tickets" imageUrl={imgHero} />

      <section aria-label="Taping dates" className="px-[16px] sm:px-[40px] pt-[40px] sm:pt-[60px]">
        <div className="max-w-[1200px] mx-auto">
          <EventCalendar />
        </div>
      </section>

      <section className="px-[16px] sm:px-[40px] py-[40px] sm:py-[60px]">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-['Inter:Black',sans-serif] font-black text-[24px] leading-[28px] min-[834px]:text-[28px] min-[834px]:leading-[30px] text-[#222] mb-[24px] min-[834px]:mb-[30px] uppercase">
            FAQ
          </h2>
          <Accordion items={faqs} />
        </div>
      </section>
    </PageLayout>
  );
}
