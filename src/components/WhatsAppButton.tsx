import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "27663242611";
  const message = "Hi! I'm interested in your shoe cleaning services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" />
      <span className="absolute right-full mr-3 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
        Chat with us!
      </span>
    </a>
  );
};

export default WhatsAppButton;
