import type { PersonalisationConfig } from "@/types";

export function GreetingCard({ settings }: { settings: PersonalisationConfig }) {
  return (
    <article
      className={`hamper-greeting-card hamper-greeting-card--font-${settings.gift_card_font}`}
      aria-label="Personalised greeting card"
    >
      <span className="hamper-greeting-card__ornament" aria-hidden="true">✦ · ✧ · ✦</span>
      <p>{settings.gift_card_message || "Your message will appear here."}</p>
      <span className="hamper-greeting-card__footer" aria-hidden="true">With warmth</span>
    </article>
  );
}
