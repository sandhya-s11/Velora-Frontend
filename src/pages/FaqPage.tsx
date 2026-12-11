import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

const questions = [
  {
    question: "How does Velora work?",
    answer: "Share your gifting requirements, explore AI-assisted recommendations, design a hamper, add personal touches and request a quotation.",
  },
  {
    question: "How do AI recommendations work?",
    answer: "A trained recommendation model ranks products from the current catalogue using brief details such as occasion, recipient type, budget and preferences. Results are suggestions for review, not guarantees of suitability, availability or supplier acceptance.",
  },
  {
    question: "How are budgets and prices handled?",
    answer: "Product prices are shown with each item. Your quotation brings together the products selected for your hamper.",
  },
  {
    question: "Can I arrange bulk gifting?",
    answer: "Yes. You can include the number of recipients in your gifting brief and explore options for your group.",
  },
  {
    question: "Can products be customised?",
    answer: "Personalisation options depend on the products selected. Add your preferences while creating a hamper.",
  },
  {
    question: "Can I add a logo or personal message?",
    answer: "You can add a personal message to your gift card while creating your hamper.",
  },
  {
    question: "How do I get a quotation?",
    answer: "Create and save a hamper, then request a quotation from your selected products.",
  },
  {
    question: "Can I place an order or send an enquiry?",
    answer: "You can send an enquiry about a quotation from your account. Order updates are available in Track Orders.",
  },
];

export function FaqPage() {
  return (
    <section className="public-page">
      <Container>
        <PageHeader
          eyebrow="A few helpful answers"
          title="Frequently asked questions"
          description="Answers to common questions about creating and sending thoughtful gifts."
        />
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-item__number">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.question}</span>
                <span className="faq-item__icon" aria-hidden="true">+</span>
              </summary>
              <div className="faq-item__answer"><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
        <div className="faq-contact">
          <div>
            <p className="eyebrow">Still have questions?</p>
            <h2>Read our supplier information or visit contact.</h2>
          </div>
          <div className="faq-contact__actions">
            <Link className="button button--secondary" to="/suppliers">Supplier information</Link>
            <Link className="button button--primary" to="/contact">Contact</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
