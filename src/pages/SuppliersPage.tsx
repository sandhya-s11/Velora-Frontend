import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

const supplierInformation = [
  {
    title: "Product catalogue participation",
    description: "Help customers discover your products with clear names, categories and descriptions.",
  },
  {
    title: "Product information and images",
    description: "Clear product names, categories, materials and photography help customers understand each listing.",
  },
  {
    title: "Pricing and stock",
    description: "Share product pricing and availability information for gifting enquiries.",
  },
  {
    title: "Customisation",
    description: "Let customers know which personalisation options are available for your products.",
  },
];

export function SuppliersPage() {
  return (
    <section className="public-page">
      <Container>
        <PageHeader
          eyebrow="For product makers and suppliers"
          title="Product information customers can understand"
          description="Showcase products that make thoughtful gifts for every occasion."
        />
        <div className="supplier-grid">
          {supplierInformation.map((item, index) => (
            <article className="supplier-card" key={item.title}>
              <span className="supplier-card__number">0{index + 1}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="public-cta public-cta--compact">
          <h2>Have a supplier enquiry?</h2>
          <p>We’d love to hear from you.</p>
          <Link className="button button--primary" to="/contact">Go to contact</Link>
        </div>
      </Container>
    </section>
  );
}
