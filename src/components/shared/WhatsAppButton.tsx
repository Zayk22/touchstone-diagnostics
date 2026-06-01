import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phoneNumber = "2348135013424";
  const message = encodeURIComponent(
    "Hello Touchstone Diagnostics,\n\nI would like to make an enquiry.\n\nThank you."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 hover:scale-105 transition-all duration-200"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}