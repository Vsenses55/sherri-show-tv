interface PageHeroProps {
  title: string;
  imageUrl: string;
}

/** Wide photo with the page title on a white tab along its bottom edge. */
export function PageHero({ title, imageUrl }: PageHeroProps) {
  return (
    <section className="px-[16px] sm:px-[40px]">
      <div className="relative max-w-[1200px] mx-auto h-[240px] sm:h-[320px] min-[1100px]:h-[423px] rounded-[8px] overflow-hidden bg-black">
        <img alt="" className="block size-full object-cover" src={imageUrl} />
        <div className="absolute -bottom-px inset-x-[16px] flex justify-center">
          <h1 className="bg-white rounded-t-[8px] px-[20px] min-[834px]:px-[36px] pt-[14px] pb-[12px] min-[834px]:pt-[18px] min-[834px]:pb-[15px] font-['Inter:Black',sans-serif] font-black text-[24px] leading-[28px] min-[834px]:text-[32px] min-[834px]:leading-[36px] min-[1376px]:text-[38px] min-[1376px]:leading-[40px] text-[#222] text-center uppercase">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
