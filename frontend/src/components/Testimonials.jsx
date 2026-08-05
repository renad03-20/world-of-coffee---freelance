import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS } from "@/data/business";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const Testimonials = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 md:py-36 bg-espresso-900/40">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.testimonials.index} title={t.testimonials.title} heading={t.testimonials.heading} />

        <Reveal>
          <div data-testid="rating-badge" className="inline-flex items-center gap-3 mb-12 border border-gold/25 rounded-full px-6 py-3">
            <span className="font-display text-3xl text-gold">{BUSINESS.rating}</span>
            <span className="flex gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? "text-gold fill-gold" : "text-gold/30"}`}
                />
              ))}
            </span>
            <span className="text-sm text-cream-dim">{t.testimonials.ratingLabel}</span>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.testimonials.items.map((r, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <blockquote
                data-testid={`testimonial-${i}`}
                className="relative h-full border border-cream/10 hover:border-gold/25 rounded-sm p-8 md:p-10 transition-colors duration-500 bg-espresso-950/50"
              >
                <Quote className="w-8 h-8 text-gold/40 mb-6" strokeWidth={1.25} />
                <p className="font-display text-lg md:text-xl text-cream leading-relaxed mb-6">“{r.text}”</p>
                <footer className="flex items-center gap-2 text-sm text-cream-mute">
                  <span className="flex gap-0.5" aria-label={`${r.stars} / 5`}>
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s < r.stars ? "text-gold fill-gold" : "text-gold/25"}`} />
                    ))}
                  </span>
                  <span>· {t.testimonials.source}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
