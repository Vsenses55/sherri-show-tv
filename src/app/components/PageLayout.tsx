import type { ReactNode } from "react";
import { About } from "./About";
import { Footer } from "./Footer";
import { NavigationBar } from "./NavigationBar";
import { ScrollReveal } from "./ScrollReveal";
import { StayConnected } from "./StayConnected";
import { Ticker } from "./Ticker";
import imgBannerSmall from "figma:asset/b814c09559e840f08c23af5fd54c2a70380c4b63.png";
import imgBannerWide from "@/assets/sherri-banner-728x90.jpg";

interface PageLayoutProps {
  children: ReactNode;
  showAbout?: boolean;
  /** Repeats the promo at full size above the footer */
  showBottomBanner?: boolean;
}

/** Shared frame for inner pages: nav, ticker and banner above; about, newsletter and footer below. */
export function PageLayout({ children, showAbout = true, showBottomBanner = false }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />

      <div className="pt-[24px] min-[834px]:pt-[32px] min-[1376px]:pt-[40px] pb-[40px]">
        <Ticker
          items={[
            "Upcoming guest: Oprah Winfrey",
            "Special giveaway this Friday",
            "New episodes every weekday at 2pm",
          ]}
          speed={50}
        />
      </div>

      {/* The slim 728x90 banner is unreadable on phones, so they get the taller one */}
      <div className="flex justify-center pb-[40px]">
        <picture className="block w-full max-w-[364px] min-[834px]:max-w-[728px]">
          <source media="(min-width: 834px)" srcSet={imgBannerWide} />
          <img alt="Promo Codes Available" className="block w-full h-auto" src={imgBannerSmall} />
        </picture>
      </div>

      <main>{children}</main>

      {showAbout && (
        <ScrollReveal>
          <About />
        </ScrollReveal>
      )}

      <div id="stay-connected">
        <ScrollReveal>
          <StayConnected />
        </ScrollReveal>
      </div>

      {showBottomBanner && (
        <div className="flex justify-center px-[16px] sm:px-[40px] pt-[20px] pb-[60px] sm:pb-[80px]">
          <img alt="Promo Codes Available" className="block w-full max-w-[970px] h-auto" src={imgBannerSmall} />
        </div>
      )}

      <footer className="px-[16px] sm:px-[40px] pb-[40px]">
        <Footer />
      </footer>
    </div>
  );
}
