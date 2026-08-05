import Reveal from "@/components/Reveal";

const SectionHeader = ({ index, title, heading }) => (
  <div className="mb-14 md:mb-20">
    <Reveal>
      <div className="flex items-center gap-4 mb-6">
        <span className="font-display text-gold text-sm tracking-[0.3em]">{index}</span>
        <span className="h-px w-16 bg-gold/40" />
        <span className="text-cream-dim text-xs tracking-[0.3em] uppercase">{title}</span>
      </div>
    </Reveal>
    <Reveal delay={0.1}>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream leading-tight max-w-3xl">
        {heading}
      </h2>
    </Reveal>
  </div>
);

export default SectionHeader;
