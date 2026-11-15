const ITEMS = [
  "FASHION",
  "BEAUTY",
  "FRAGRANCE",
  "RETAIL",
  "BOOKS",
  "CULTURE",
  "THEATRE",
  "HOSPITALITY",
  "HOME",
  "LIFESTYLE",
];

export const Marquee = () => (
  <div data-testid="sector-marquee" className="relative bg-ink">
    <div className="h-[2px] bg-gold/25" />
    <div className="h-px mt-[3px] bg-gold/15" />
    <div className="py-7 overflow-hidden">
      <div className="marquee-track flex w-max items-center">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif italic text-2xl sm:text-3xl text-cream/35 px-8 whitespace-nowrap">
              {item}
            </span>
            <span className="w-[6px] h-[6px] rotate-45 border border-gold/50" />
          </span>
        ))}
      </div>
    </div>
    <div className="h-px mb-[3px] bg-gold/15" />
    <div className="h-[2px] bg-gold/25" />
  </div>
);
