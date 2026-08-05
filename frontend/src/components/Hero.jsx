import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS, IMAGES, waLink } from "@/data/business";
import { scrollToSection } from "@/lib/scroll";

const MaskedLine = ({ children, delay, className }) => (
  <span className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "115%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 260]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="top" className="relative min-h-svh flex flex-col justify-end overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={IMAGES.hero}
          alt=""
          aria-hidden="true"
          className="w-full h-[120%] object-cover object-center opacity-40"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950 via-espresso-950/60 to-espresso-950/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,9,6,0.55)_100%)]" />

      <motion.span
        aria-hidden="true"
        style={{ opacity: fade }}
        className="hidden lg:block absolute end-8 top-1/2 -translate-y-1/2 text-cream-mute text-[11px] tracking-[0.5em] [writing-mode:vertical-rl]"
      >
        {t.hero.side}
      </motion.span>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 pb-14 md:pb-20 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center gap-3 mb-8"
        >
          <span data-testid="hero-badge" className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-gold border border-gold/30 rounded-full px-4 py-2">
            <MapPin className="w-3.5 h-3.5" />
            {t.hero.badge}
          </span>
          <span data-testid="hero-hours" className="inline-flex items-center gap-2 text-xs text-cream-dim">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            {t.hero.openNow}
          </span>
        </motion.div>

        <h1 className="font-display text-cream leading-[0.95] text-[17vw] sm:text-[13vw] lg:text-[9.5rem] tracking-tight">
          <MaskedLine delay={0.35}>{t.hero.line1}</MaskedLine>
          <MaskedLine delay={0.5} className="text-gold italic">
            {t.hero.line2}
          </MaskedLine>
        </h1>

        <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.p
            data-testid="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="text-cream-dim text-base md:text-lg max-w-md leading-relaxed"
          >
            {t.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              data-testid="hero-whatsapp-cta"
              href={waLink(t.hero.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 bg-gold hover:bg-gold-light text-espresso-950 font-semibold rounded-full px-7 py-3.5 transition-[background-color,transform] duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              {t.hero.ctaPrimary}
            </a>
            <button
              data-testid="hero-menu-cta"
              onClick={() => scrollToSection("#menu")}
              className="inline-flex items-center gap-2 text-cream border border-cream/25 hover:border-gold hover:text-gold rounded-full px-7 py-3.5 transition-[border-color,color] duration-300"
            >
              {t.hero.ctaSecondary}
            </button>
          </motion.div>
        </div>

        <motion.button
          data-testid="hero-scroll-indicator"
          onClick={() => scrollToSection("#story")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-14 flex items-center gap-3 text-cream-mute text-xs tracking-[0.3em] uppercase"
          aria-label={t.hero.scroll}
        >
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
            <ArrowDown className="w-4 h-4 text-gold" />
          </motion.span>
          {t.hero.scroll}
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
