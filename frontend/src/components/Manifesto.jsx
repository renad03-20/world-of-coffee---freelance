import { useLanguage } from "@/context/LanguageContext";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const Manifesto = () => {
  const { t } = useLanguage();

  return (
    <section id="story" className="relative py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.manifesto.index} title={t.manifesto.title} heading={t.manifesto.heading} />
        <div>
          {t.manifesto.chapters.map((ch, i) => (
            <Reveal key={ch.num} delay={i * 0.08}>
              <div
                data-testid={`manifesto-chapter-${ch.num}`}
                className="group grid grid-cols-[auto_1fr] md:grid-cols-[120px_1fr_2fr] gap-x-6 md:gap-x-12 gap-y-3 items-baseline py-10 md:py-14 border-t border-cream/10 last:border-b transition-colors duration-500 hover:border-gold/30"
              >
                <span className="font-display text-3xl md:text-5xl text-gold/50 group-hover:text-gold transition-colors duration-500">
                  {ch.num}
                </span>
                <h3 className="font-display text-2xl md:text-4xl text-cream">{ch.title}</h3>
                <p className="col-span-2 md:col-span-1 text-cream-dim text-base md:text-lg leading-relaxed max-w-xl">
                  {ch.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
