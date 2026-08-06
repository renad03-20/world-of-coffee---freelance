import { Check, Clock, Facebook, Instagram, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS, waLink } from "@/data/business";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

const Contact = () => {
  const { t, lang } = useLanguage();

  const rows = [
    { icon: MapPin, label: t.contact.addressLabel, value: BUSINESS.address[lang], href: BUSINESS.mapsUrl, testId: "contact-address" },
    { icon: Phone, label: t.contact.phoneLabel, value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneIntl}`, testId: "contact-phone" },
    { icon: MessageCircle, label: t.contact.whatsappLabel, value: BUSINESS.phoneDisplay, href: waLink(t.contact.waMessage), testId: "contact-whatsapp" },
    { icon: Clock, label: t.contact.hoursLabel, value: BUSINESS.hours[lang], testId: "contact-hours" },
    { icon: Instagram, label: t.contact.followLabel, value: "@worldofcoffeesa", href: BUSINESS.instagram, testId: "contact-instagram" },
    { icon: Facebook, label: t.contact.followLabel, value: "worldofcoffeesa", href: BUSINESS.facebook, testId: "contact-facebook" },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <SectionHeader index={t.contact.index} title={t.contact.title} heading={t.contact.heading} />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <ul className="divide-y divide-cream/10 border-y border-cream/10">
              {rows.map((r) => {
                const Inner = (
                  <>
                    <r.icon className="w-5 h-5 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="flex-1">
                      <span className="block text-xs tracking-[0.25em] uppercase text-cream-mute mb-1">{r.label}</span>
                      <span className="text-cream text-base md:text-lg" dir={r.testId === "contact-phone" || r.testId === "contact-whatsapp" ? "ltr" : undefined}>
                        {r.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={r.testId}>
                    {r.href ? (
                      <a
                        data-testid={r.testId}
                        href={r.href}
                        target={r.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 py-5 hover:bg-espresso-900/50 transition-colors duration-300 px-2 -mx-2 rounded-sm"
                      >
                        {Inner}
                      </a>
                    ) : (
                      <div data-testid={r.testId} className="flex items-start gap-4 py-5 px-2 -mx-2">
                        {Inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  data-testid="contact-whatsapp-cta"
                  href={waLink(t.contact.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-gold hover:bg-gold-light text-espresso-950 font-semibold rounded-full px-7 py-3.5 transition-[background-color,transform] duration-300 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.contact.ctaWhatsapp}
                </a>
                <a
                  data-testid="contact-call-cta"
                  href={`tel:${BUSINESS.phoneIntl}`}
                  className="inline-flex items-center gap-2.5 text-cream border border-cream/25 hover:border-gold hover:text-gold rounded-full px-7 py-3.5 transition-[border-color,color] duration-300"
                >
                  <Phone className="w-5 h-5" />
                  {t.contact.ctaCall}
                </a>
                <a
                  data-testid="contact-directions-cta"
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream border border-cream/25 hover:border-gold hover:text-gold rounded-full px-7 py-3.5 transition-[border-color,color] duration-300"
                >
                  <Navigation className="w-5 h-5" />
                  {t.contact.ctaDirections}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10">
                <h3 className="text-xs tracking-[0.25em] uppercase text-cream-mute mb-4">
                  {t.contact.amenitiesTitle}
                </h3>
                <ul data-testid="contact-amenities" className="flex flex-wrap gap-2.5">
                  {t.contact.amenities.map((a) => (
                    <li
                      key={a}
                      className="inline-flex items-center gap-1.5 text-xs text-cream-dim border border-cream/15 hover:border-gold/40 rounded-full px-3.5 py-1.5 transition-colors duration-300"
                    >
                      <Check className="w-3.5 h-3.5 text-gold" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative rounded-sm overflow-hidden border border-gold/20 aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]">
              <iframe
                data-testid="contact-map"
                src={BUSINESS.mapsEmbed}
                title={t.contact.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale-[0.35] contrast-[1.05]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
