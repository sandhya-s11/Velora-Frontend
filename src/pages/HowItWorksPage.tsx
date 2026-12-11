import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

const stages = [
  {
    number: "01",
    title: "Requirements",
    description: "Set out the occasion, recipient group, quantity, per-person budget and product preferences that should shape the brief.",
    detail: "A clear brief gives the recommendation service useful context. Avoid adding personal or sensitive recipient data.",
  },
  {
    number: "02",
    title: "AI recommendations",
    description: "The recommendation model ranks products from the current catalogue against the gifting brief.",
    detail: "Recommendations are decision support, not a guarantee of suitability, availability or supplier acceptance.",
  },
  {
    number: "03",
    title: "Hamper designer",
    description: "Bring products together and review the combination against the intended budget.",
    detail: "Choose products and arrange them to create a hamper that fits your brief.",
  },
  {
    number: "04",
    title: "Personalisation",
    description: "Consider a gift-card message and review product-specific branding information.",
    detail: "Add a gift-card message and choose personal touches for your hamper.",
  },
  {
    number: "05",
    title: "Final preview",
    description: "Review the selected products and the recorded details before preparing a quotation.",
    detail: "Review your selected products and hamper details before continuing.",
  },
  {
    number: "06",
    title: "Quotation",
    description: "A quotation can be generated from a saved hamper using the current catalogue and pricing inputs.",
    detail: "Review the itemised products and pricing for your hamper.",
  },
];

export function HowItWorksPage() {
  return (
    <section className="public-page">
      <Container>
        <PageHeader
          eyebrow="The Velora journey"
          title="From a thoughtful brief to a considered hamper"
          description="Velora brings product discovery, AI-assisted recommendations and hamper pricing into one guided journey."
        />
        <div className="journey-intro">
          <span className="journey-intro__line" aria-hidden="true" />
          <p>
            AI helps you explore product combinations based on your gifting preferences and budget.
          </p>
        </div>
        <ol className="process-list">
          {stages.map((stage) => (
            <li className="process-step" key={stage.number}>
              <span className="process-step__number">{stage.number}</span>
              <div className="process-step__content">
                <h2>{stage.title}</h2>
                <p>{stage.description}</p>
                <p className="process-step__detail">{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="public-note" role="note">
          <strong>The requirements wizard and AI recommendation request are available.</strong>
          <span>The hamper designer, personalisation, final preview and quotation pages currently provide route foundations; their complete interactive journeys are planned for later stages.</span>
        </div>
        <div className="public-cta public-cta--compact">
          <h2>Start with the gifting brief.</h2>
          <Link className="button button--primary" to="/create/new">Start creating</Link>
        </div>
      </Container>
    </section>
  );
}
