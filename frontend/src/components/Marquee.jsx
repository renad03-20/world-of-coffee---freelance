import { useLanguage } from "@/context/LanguageContext";

const Marquee = () => {
  const { t } = useLanguage();
  const items = [...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <div className="relative border-y border-gold/15 bg-espresso-900/60 py-5 overflow-hidden" aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-xl md:text-2xl text-cream-dim px-8 whitespace-nowrap">{item}</span>
            <span className="text-gold text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
