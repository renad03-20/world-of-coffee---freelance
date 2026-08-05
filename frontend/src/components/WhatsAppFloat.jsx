import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { waLink } from "@/data/business";

const WhatsAppFloat = () => {
  const { t } = useLanguage();

  return (
    <motion.a
      data-testid="whatsapp-float"
      href={waLink(t.contact.waMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 end-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping [animation-duration:2.5s]" aria-hidden="true" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gold text-espresso-950 shadow-[0_8px_30px_rgba(201,162,75,0.35)] transition-[background-color,transform] duration-300 group-hover:bg-gold-light group-hover:scale-105">
        <MessageCircle className="w-6 h-6" />
      </span>
    </motion.a>
  );
};

export default WhatsAppFloat;
