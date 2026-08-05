import { Bean, Citrus, Croissant, Flame, Snowflake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const MenuList = ({ title, icon: Icon, items, currency, testId }) => (
  <div>
    <Reveal>
      <div className="flex items-center gap-3 mb-8">
        <Icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
        <h3 className="font-display text-2xl md:text-3xl text-cream">{title}</h3>
      </div>
    </Reveal>
    <ul className="space-y-5">
      {items.map((item, i) => (
        <Reveal key={item.name} delay={i * 0.04} y={20}>
          <li data-testid={`${testId}-item-${i}`} className="group flex items-baseline gap-3">
            <span className="font-display text-lg md:text-xl text-cream group-hover:text-gold transition-colors duration-300">
              {item.name}
            </span>
            <span className="flex-1 border-b border-dotted border-cream/20 group-hover:border-gold/40 transition-colors duration-300" />
            <span className="font-display text-lg text-gold whitespace-nowrap">
              {item.price} <span className="text-xs text-cream-mute">{currency}</span>
            </span>
          </li>
        </Reveal>
      ))}
    </ul>
  </div>
);

const MenuSection = () => {
  const { t } = useLanguage();

  const cats = [
    { key: "hot", icon: Flame },
    { key: "cold", icon: Snowflake },
    { key: "juices", icon: Citrus },
    { key: "bakery", icon: Croissant },
  ];

  return (
    <section id="menu" className="relative py-24 md:py-36 bg-espresso-900/40">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.menu.index} title={t.menu.title} heading={t.menu.heading} />
        <div className="grid md:grid-cols-2 gap-14 md:gap-x-24 md:gap-y-20">
          {cats.map((c) => (
            <MenuList
              key={c.key}
              title={t.menu.categories[c.key].title}
              icon={c.icon}
              items={t.menu.categories[c.key].items}
              currency={t.menu.currency}
              testId={`menu-${c.key}`}
            />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div data-testid="menu-beans" className="mt-16 border border-gold/20 rounded-sm p-8 bg-espresso-950/60">
            <div className="flex items-center gap-3 mb-6">
              <Bean className="w-5 h-5 text-gold" strokeWidth={1.5} />
              <h3 className="font-display text-xl md:text-2xl text-cream">{t.menu.beans.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {t.menu.beans.items.map((b) => (
                <li key={b.name} className="flex items-baseline gap-2.5 text-cream-dim">
                  <span>{b.name}</span>
                  <span className="font-display text-gold">
                    {b.price} <span className="text-xs text-cream-mute">{t.menu.currency}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p data-testid="menu-note" className="mt-10 text-center text-sm text-cream-mute tracking-wide">
            {t.menu.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default MenuSection;
