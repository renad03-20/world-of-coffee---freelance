import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS } from "@/data/business";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const Stars = ({ n }) => (
  <span className="flex gap-0.5" aria-label={`${n} / 5`}>
    {[...Array(5)].map((_, s) => (
      <Star key={s} className={`w-3.5 h-3.5 ${s < n ? "text-gold fill-gold" : "text-gold/25"}`} />
    ))}
  </span>
);

const Testimonials = () => {
  const { t } = useLanguage();
  const isRtl = t.dir === "rtl";
  const items = t.testimonials.items;
  const [perPage, setPerPage] = useState(3);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerPage(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pageCount = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = page % pageCount;
  const next = useCallback(() => setPage((p) => (p + 1) % pageCount), [pageCount]);
  const prev = () => setPage((p) => (p - 1 + pageCount) % pageCount);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const visible = items.slice(safePage * perPage, safePage * perPage + perPage);
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <section className="relative py-24 md:py-36 bg-espresso-900/40">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.testimonials.index} title={t.testimonials.title} heading={t.testimonials.heading} />

        <Reveal>
          <div data-testid="rating-badge" className="inline-flex items-center gap-3 mb-12 border border-gold/25 rounded-full px-6 py-3">
            <span className="font-display text-3xl text-gold">{BUSINESS.rating}</span>
            <span className="flex gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < 4 ? "text-gold fill-gold" : "text-gold/30"}`} />
              ))}
            </span>
            <span className="text-sm text-cream-dim">{t.testimonials.ratingLabel}</span>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${safePage}-${perPage}`}
            initial={{ opacity: 0, x: isRtl ? -40 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 40 : -40 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-3 gap-6"
          >
            {visible.map((r, i) => (
              <blockquote
                key={r.text.slice(0, 24)}
                data-testid={`testimonial-${i}`}
                className="relative h-full border border-cream/10 hover:border-gold/25 rounded-sm p-8 transition-colors duration-500 bg-espresso-950/50 flex flex-col"
              >
                <Quote className="w-8 h-8 text-gold/40 mb-6" strokeWidth={1.25} />
                <p className="font-display text-lg md:text-xl text-cream leading-relaxed mb-6 flex-1">“{r.text}”</p>
                <footer className="flex items-center gap-2 text-sm text-cream-mute">
                  <Stars n={r.stars} />
                  <span>· {t.testimonials.source}</span>
                </footer>
              </blockquote>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            data-testid="testimonial-prev"
            onClick={prev}
            aria-label="Previous reviews"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-cream/20 text-cream-dim hover:text-gold hover:border-gold transition-colors duration-300"
          >
            <PrevIcon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {[...Array(pageCount)].map((_, i) => (
              <button
                key={i}
                data-testid={`testimonial-dot-${i}`}
                onClick={() => setPage(i)}
                aria-label={`Reviews page ${i + 1}`}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === safePage ? "w-8 bg-gold" : "w-3 bg-cream/20 hover:bg-cream/40"
                }`}
              />
            ))}
          </div>
          <button
            data-testid="testimonial-next"
            onClick={next}
            aria-label="Next reviews"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-cream/20 text-cream-dim hover:text-gold hover:border-gold transition-colors duration-300"
          >
            <NextIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
