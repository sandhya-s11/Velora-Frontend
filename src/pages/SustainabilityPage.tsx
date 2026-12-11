import { Link } from "react-router-dom";
import { CatalogueGrid } from "@/components/public/CatalogueGrid";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { useCatalogue } from "@/hooks/useCatalogue";

export function SustainabilityPage() {
  const { products, status, retry } = useCatalogue();

  return (
    <section className="public-page">
      <Container>
        <PageHeader
          eyebrow="Thoughtful product details"
          title="Explore materials and handcrafted gifts"
          description="Discover the materials and details of products in the Velora collection."
        />
        <div className="evidence-intro">
          <article>
            <span className="evidence-intro__mark" aria-hidden="true">01</span>
            <h2>Materials and making</h2>
            <p>
              Explore product materials and distinctive handcrafted details as you plan a thoughtful gift.
            </p>
          </article>
          <article>
            <span className="evidence-intro__mark" aria-hidden="true">02</span>
            <h2>Find the right fit</h2>
            <p>
              Compare the products in our collection and choose pieces that suit your occasion and recipients.
            </p>
          </article>
        </div>

        <section className="evidence-section" aria-labelledby="evidence-products-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From the current catalogue</p>
              <h2 id="evidence-products-title">Materials in the collection</h2>
            </div>
          </div>
          {status === "ready" ? (
            <div className="evidence-list">
              {products.slice(0, 5).map((product) => (
                <article className="evidence-row" key={product.product_id}>
                  <div>
                    <span className="eyebrow">{product.product_id} · {product.category}</span>
                    <h3>{product.product_name}</h3>
                    <p>Material as listed: {product.material_as_listed}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <CatalogueGrid
              products={[]}
              status={status}
              retry={retry}
              emptyTitle="No product evidence is available"
              emptyDescription="The catalogue did not return product records to review."
            />
          )}
        </section>

        <div className="public-cta public-cta--compact">
          <h2>Review the catalogue details for yourself.</h2>
          <Link className="button button--primary" to="/explore">Explore gifts</Link>
        </div>
      </Container>
    </section>
  );
}
