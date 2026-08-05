export const BUSINESS = {
  name: "World of Coffee",
  nameAr: "عالم القهوة",
  phoneDisplay: "050 381 6760",
  phoneIntl: "+966503816760",
  whatsapp: "966503816760",
  email: "[ADD BUSINESS EMAIL]",
  address: {
    en: "Abd Al Qadous Al Ansari, Al Sulaymaniyah, Jeddah 22253",
    ar: "عبد القدوس الأنصاري، السليمانية، جدة 22253",
  },
  mapsUrl: "https://maps.app.goo.gl/B32VyNvdZw7ojvNj7",
  mapsEmbed:
    "https://www.google.com/maps?q=World+of+Coffee,+Al+Sulaymaniyah,+Jeddah&output=embed",
  instagram: "https://www.instagram.com/worldofcoffeesa/",
  hours: {
    en: "Daily · 6:00 AM – 12:00 AM",
    ar: "يومياً · 6:00 صباحاً – 12:00 منتصف الليل",
  },
  rating: 4.3,
};

export const waLink = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2000&auto=format&fit=crop",
  espresso:
    "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=1200&auto=format&fit=crop",
  latte: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop",
  barista:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop",
  interior:
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600&auto=format&fit=crop",
  iced: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1200&auto=format&fit=crop",
  pour: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop",
};
