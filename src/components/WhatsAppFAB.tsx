import { MessageCircle } from "lucide-react";

const WhatsAppFAB = () => {
  return (
    <a
      href={import.meta.env.VITE_WHATSAPP_URI}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-whatsapp text-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppFAB;
