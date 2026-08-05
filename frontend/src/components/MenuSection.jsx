import { Flame, Snowflake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const MenuList = ({ title, icon: Icon, items, testId }) => (
  <div>
    <Reveal>
      <div className="flex items-center gap-3 mb-8">
        <Icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
        <h3 className="font-display text-2xl md:text-3xl text-cream">{title}</h3>
      </div>
    </Reveal>
    <ul className="space-y-7">
      {items.map((item, i) => (
        <Reveal key={item.name} delay={i * 0.05} y={24}>
          <li data-testid={`${testId}-item-${i}`} className="group">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-xl md:text-2xl text-cream group-hover:text-gold transition-colors duration-300">
                {item.name}
              </span>
              <span className="flex-1 border-b border-dotted border-cream/20 group-hover:border-gold/40 transition-colors duration-300" />
            </div>
            <p className="mt-1.5 text-sm text-cream-mute leading-relaxed">{item.desc}</p>
          </li>
        </Reveal>
      ))}
    </ul>
  </div>
);

const MenuSection = () => {
  const { t } = useLanguage();

  return (
    <section id="menu" className="relative py-24 md:py-36 bg-espresso-900/40">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.menu.index} title={t.menu.title} heading={t.menu.heading} />
        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <MenuList title={t.menu.hot} icon={Flame} items={t.menu.items.hot} testId="menu-hot" />
          <MenuList title={t.menu.cold} icon={Snowflake} items={t.menu.items.cold} testId="menu-cold" />
        </div>
        <Reveal delay={0.2}>
          <p data-testid="menu-note" className="mt-16 text-center text-sm text-cream-mute tracking-wide">
            {t.menu.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default MenuSection;
