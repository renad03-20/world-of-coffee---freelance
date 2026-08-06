import { Coffee, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS } from "@/data/business";
import { scrollToSection } from "@/lib/scroll";

const Footer = () => {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gold/15 bg-espresso-900/60 pt-16 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-14">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Coffee className="w-6 h-6 text-gold" strokeWidth={1.5} />
              <span className="font-display text-2xl text-cream">
                {lang === "ar" ? BUSINESS.nameAr : BUSINESS.name}
              </span>
            </div>
            <p className="text-cream-mute text-sm max-w-xs">{t.footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {[
              { id: "#menu", label: t.nav.menu },
              { id: "#story", label: t.nav.story },
              { id: "#gallery", label: t.nav.gallery },
              { id: "#contact", label: t.nav.contact },
            ].map((l) => (
              <button
                key={l.id}
                data-testid={`footer-link-${l.id.slice(1)}`}
                onClick={() => scrollToSection(l.id)}
                className="text-sm text-cream-dim hover:text-gold transition-colors duration-300"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              data-testid="footer-instagram"
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-cream/20 text-cream-dim hover:text-gold hover:border-gold transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a
              data-testid="footer-facebook"
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-cream/20 text-cream-dim hover:text-gold hover:border-gold transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <p aria-hidden="true" className="font-display text-[16vw] leading-none text-center text-cream/[0.04] select-none whitespace-nowrap">
          {lang === "ar" ? "عالم القهوة" : "WORLD OF COFFEE"}
        </p>

        <div className="mt-10 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-mute">
          <span data-testid="footer-copyright">
            © {year} {lang === "ar" ? BUSINESS.nameAr : BUSINESS.name} — {t.footer.rights}
          </span>
          <span>{t.footer.madeIn}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
