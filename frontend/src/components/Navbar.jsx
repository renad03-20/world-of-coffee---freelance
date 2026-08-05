import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, Menu as MenuIcon, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS } from "@/data/business";
import { scrollToSection } from "@/lib/scroll";

const Navbar = () => {
  const { t, lang, toggle } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "#menu", label: t.nav.menu },
    { id: "#story", label: t.nav.story },
    { id: "#gallery", label: t.nav.gallery },
    { id: "#contact", label: t.nav.contact },
  ];

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "bg-espresso-950/85 backdrop-blur-xl border-b border-gold/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-10 h-[72px] flex items-center justify-between" aria-label="Main">
        <button
          data-testid="nav-logo"
          onClick={() => go("#top")}
          className="flex items-center gap-2.5 text-cream focus-visible:outline-gold"
        >
          <Coffee className="w-5 h-5 text-gold" strokeWidth={1.5} />
          <span className="font-display text-lg tracking-wide">
            {lang === "ar" ? BUSINESS.nameAr : BUSINESS.name}
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id.slice(1)}`}
              onClick={() => go(l.id)}
              className="text-sm text-cream-dim hover:text-gold transition-colors duration-300 tracking-wide focus-visible:outline-gold"
            >
              {l.label}
            </button>
          ))}
          <button
            data-testid="lang-toggle"
            onClick={toggle}
            aria-label={t.nav.toggleLabel}
            className="text-sm font-semibold text-espresso-950 bg-gold hover:bg-gold-light transition-colors duration-300 rounded-full px-4 py-1.5"
          >
            {t.nav.toggle}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            data-testid="lang-toggle-mobile"
            onClick={toggle}
            aria-label={t.nav.toggleLabel}
            className="text-sm font-semibold text-espresso-950 bg-gold rounded-full px-3.5 py-1.5"
          >
            {t.nav.toggle}
          </button>
          <button
            data-testid="mobile-menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="text-cream p-2"
          >
            {open ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-espresso-950/95 backdrop-blur-xl border-b border-gold/10"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <button
                  key={l.id}
                  data-testid={`mobile-nav-link-${l.id.slice(1)}`}
                  onClick={() => go(l.id)}
                  className="text-start text-lg text-cream hover:text-gold transition-colors font-display"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
