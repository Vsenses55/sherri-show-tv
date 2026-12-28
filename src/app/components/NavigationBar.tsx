import { useEffect, useState } from "react";
import { Link } from "react-router";
import searchSvgPaths from "@/imports/svg-19wyztb5yg";
import imgLogoSherriUnderline from "figma:asset/871d464770a654b7c804b8a55019b5b6df3d2895.png";
import imgSherriMastheadHost1 from "figma:asset/de18f2b37409892e5c0a14db555a8a769f9bae86.png";
import imgMasthead from "figma:asset/53b38aaaa1c16e962ca4a63dc19588b5c30087d9.png";
import { Menu, X } from "lucide-react";
import DesktopIconSearchClose from "@/imports/DesktopIconSearchClose";

/** Single source of truth for the primary nav links, shared by the desktop
 * bar and the mobile fullscreen menu. Items without a `to` don't have a
 * page yet, so they render as inert placeholders. */
const NAV_ITEMS: { label: string; to?: string }[] = [
  { label: "EPISODES", to: "/episodes" },
  { label: "BE A GUEST" },
  { label: "WATCH", to: "/where-to-watch" },
  { label: "TICKETS" },
];

function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: { label: string; to?: string };
  className: string;
  onNavigate?: () => void;
}) {
  if (item.to) {
    return (
      <Link to={item.to} className={className} onClick={onNavigate}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href="#" className={className} onClick={onNavigate}>
      {item.label}
    </a>
  );
}

export function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [zipCode, setZipCode] = useState("90026");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Lock background scroll while the fullscreen mobile menu is open. We
  // also compensate for the scrollbar that disappears when overflow is
  // hidden - otherwise the page content (and this bar) shifts right by the
  // scrollbar's width for as long as the menu is open, which shows up as a
  // thin sliver of the white page background at the edge of the screen.
  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      return () => {
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
      };
    }
  }, [mobileMenuOpen]);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div
      className="w-full flex flex-col items-center"
      data-name="Navigation Bar"
    >
      {/* Menu Bar with Time/Station Info and Navigation */}
      <div className="bg-white w-full h-[44px] flex justify-center">
        <div className="max-w-[1376px] w-full flex items-center justify-between px-4 min-[834px]:px-8 min-[1376px]:px-12 py-2 h-full relative">
          {/* Search Overlay - Mobile (covers the navbar, leaves room on the
              right for the fixed search/close toggle button so it never moves) */}
          {searchOpen && (
            <div className="absolute left-0 right-0 top-0 bottom-0 bg-white flex items-center z-10 min-[834px]:hidden">
              <div className="bg-[#e4fafc] flex gap-[8px] h-[44px] items-center pl-[12px] pr-[12px] w-full">
                <div className="h-[13.673px] w-[13.672px] shrink-0">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 13.6716 13.6726"
                  >
                    <path d={searchSvgPaths.p29d17c00} fill="#999999" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Sherri Show"
                  className="bg-transparent font-['Inter:Regular',sans-serif] font-normal text-[16px] text-[#383838] placeholder:text-[#959595] outline-none flex-1"
                  autoFocus
                />
                <button
                  className="w-[18px] h-[18px] shrink-0"
                  onClick={closeSearch}
                  aria-label="Close search"
                >
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 18 18"
                  >
                    <path d={searchSvgPaths.p3d0f4200} fill="#FC5872" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Left - Mobile Hamburger or Desktop Time/Station Info */}
          <div className="flex gap-[12px] items-center">
            {/* Mobile - Hamburger Menu */}
            <button
              className="min-[834px]:hidden text-[#7a7a7a]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Time and Station Info */}
            <div className="flex gap-[12px] items-center">
              <p className="text-[12px] min-[834px]:text-[14px] text-[#383838]">
                <span className="font-bold">2:00pm</span> on{" "}
                <span className="font-bold">KNBC 4</span>
              </p>
              <div className="flex gap-[5px] items-center">
                <div className="bg-[#e4fafc] border border-[#d3d3d3] rounded-[4px] px-2 py-1 h-[23px] min-w-[70px] flex items-center justify-center">
                  <p className="text-[12px] text-[#383838]">{zipCode}</p>
                </div>
                <button className="bg-[#f4f4f4] rounded-[4px] px-[11px] py-[4px] h-[23px] min-w-[70px]">
                  <p className="font-['Inter:Black',sans-serif] font-black text-[10px] text-[#d3d3d3] uppercase">
                    CHANGE
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Right - Menu Items, swapped for the search bar when search is
              open (not just covered by it) so nothing can peek out from
              underneath; right padding clears the toggle button */}
          <div className="flex items-center gap-[24px] pr-[42px] min-[1376px]:pr-[58px] min-[834px]:flex-1 min-[834px]:justify-end">
            {searchOpen ? (
              <div className="hidden min-[834px]:flex bg-[#e4fafc] gap-[8px] h-[28px] items-center pl-[8px] pr-[8px] flex-1 max-w-[400px]">
                <div className="h-[13.673px] w-[13.672px] shrink-0">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 13.6716 13.6726"
                  >
                    <path d={searchSvgPaths.p29d17c00} fill="#999999" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Sherri Show"
                  className="bg-transparent font-['Inter:Regular',sans-serif] font-normal text-[12px] text-[#383838] placeholder:text-[#959595] outline-none flex-1"
                  autoFocus
                />
                <button
                  className="w-[18px] h-[18px] shrink-0"
                  onClick={closeSearch}
                  aria-label="Close search"
                >
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 18 18"
                  >
                    <path d={searchSvgPaths.p3d0f4200} fill="#FC5872" />
                  </svg>
                </button>
              </div>
            ) : (
              <div className="hidden min-[834px]:flex font-bold gap-[24px] items-center text-[12px] min-[834px]:text-[14px] text-[#7a7a7a]">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.label}
                    item={item}
                    className="hover:opacity-80 transition-opacity"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Search trigger - only shown when search is closed; once open,
              the close button lives inside the bar itself (see above). */}
          {!searchOpen && (
            <button
              className="absolute right-[12px] min-[834px]:right-[24px] min-[1376px]:right-[40px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] z-20 shrink-0"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <DesktopIconSearchClose />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu - fullscreen overlay, only visible when the menu is open */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#032a36] flex flex-col items-center justify-center gap-10 min-[834px]:hidden">
          <button
            className="absolute top-[10px] left-4 text-white"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              onNavigate={() => setMobileMenuOpen(false)}
              className="font-['Inter:Bold',sans-serif] font-bold text-[24px] text-white uppercase tracking-wide"
            />
          ))}
        </div>
      )}

      {/* Masthead */}
      <div className="w-full">
        <div className="max-w-[1376px] mx-auto relative rounded-none min-[834px]:rounded-[8px] overflow-hidden">
          {/* Background Image */}
          <img
            alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none rounded-none min-[834px]:rounded-[8px]"
            src={imgMasthead}
          />

          {/* Content */}
          <div className="relative flex flex-row items-center justify-between px-4 min-[834px]:px-8 min-[1376px]:px-[80px]">
            {/* Logo - links home so subpages can get back */}
            <Link
              to="/"
              className="flex items-center justify-center py-4 min-[834px]:py-[16px] w-[100px] min-[834px]:w-[125px] min-[1376px]:w-[202.744px]"
            >
              <img
                alt="Sherri Logo"
                className="block max-w-none h-[64px] min-[834px]:h-[80px] min-[1376px]:h-[124px] w-auto"
                src={imgLogoSherriUnderline}
              />
            </Link>

            {/* Host Image - Show on all screen sizes */}
            <div className="flex items-end h-[120px] w-[116px] min-[834px]:h-[160px] min-[834px]:w-[155px] min-[1376px]:h-[191px] min-[1376px]:w-[197px]">
              <img
                alt="Sherri Shepherd"
                className="w-full h-full object-cover object-top"
                src={imgSherriMastheadHost1}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
