export default function WhatsappCTA() {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91XXXXXXXXXX";
  const text = "Hi 122 Estates, I want help with a property in Gurgaon.";
  const encoded = encodeURIComponent(text);
  const normalized = whatsappNumber.replace(/[^\d]/g, "");
  const link = `https://wa.me/${normalized}?text=${encoded}`;

  return (
    <a className="whatsapp-float" href={link}>
      <span aria-hidden>🟢</span>
      WhatsApp +91 98100 36979
    </a>
  );
}
