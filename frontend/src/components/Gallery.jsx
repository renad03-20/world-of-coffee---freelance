import { useLanguage } from "@/context/LanguageContext";
import { IMAGES } from "@/data/business";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const Gallery = () => {
  const { t } = useLanguage();

  const frames = [
    { src: IMAGES.latte, span: "md:col-span-7 md:row-span-2", ratio: "aspect-[4/3] md:aspect-auto md:h-full" },
    { src: IMAGES.barista, span: "md:col-span-5", ratio: "aspect-[4/3]" },
    { src: IMAGES.iced, span: "md:col-span-5", ratio: "aspect-[4/3]" },
    { src: IMAGES.interior, span: "md:col-span-5", ratio: "aspect-[4/3]" },
    { src: IMAGES.pour, span: "md:col-span-7", ratio: "aspect-[16/9] md:aspect-auto md:h-full" },
  ];

  return (
    <section id="gallery" className="relative py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.gallery.index} title={t.gallery.title} heading={t.gallery.heading} />
        <div className="grid md:grid-cols-12 gap-4 md:gap-5 md:[grid-auto-rows:280px]">
          {frames.map((f, i) => (
            <Reveal key={f.src} delay={i * 0.07} className={f.span}>
              <figure
                data-testid={`gallery-frame-${i}`}
                className={`group relative overflow-hidden rounded-sm ${f.ratio} outline outline-1 outline-offset-4 outline-transparent hover:outline-gold/40 transition-[outline-color] duration-500`}
              >
                <img
                  src={f.src}
                  alt={t.gallery.alts[i]}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/50 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-700" />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
