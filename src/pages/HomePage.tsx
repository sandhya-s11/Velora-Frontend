import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { CatalogueGrid } from "@/components/public/CatalogueGrid";
import { useCatalogue } from "@/hooks/useCatalogue";
import { getProductImageUrls } from "@/services/catalogueImages";

const journeySteps = [
  ["01", "Share your brief", "Tell Velora about the occasion, recipients and budget."],
  ["02", "AI Recommendations", "Our intelligent model surfaces perfect products for your needs."],
  ["03", "Design Hamper", "Customize and combine products to create the perfect gift."],
  ["04", "Personalize", "Add messages, branding, and special touches."],
  ["05", "Preview", "Review every detail before finalizing."],
  ["06", "Get Quotation", "Instant pricing for bulk orders and corporate clients."],
];

const occasions = [
  ["Employee appreciation", "Recognize and reward your team's hard work and dedication."],
  ["Corporate events", "Celebrate milestones, launches, and company achievements."],
  ["Festivals & Seasons", "Spread joy during festive seasons with curated collections."],
  ["Client gifting", "Strengthen relationships with premium, personalized gifts."],
  ["New joiner welcome", "Make a great first impression with thoughtful welcome gifts."],
  ["Team milestones", "Mark achievements and celebrate success together."],
];

const capabilities = [
  ["AI-powered recommendations", "Smart suggestions help you find thoughtful products from our curated catalogue."],
  ["Budget-aware pricing", "Clear pricing helps you plan memorable gifts around your budget."],
  ["Custom hamper design", "Bring products together to create a gift that feels personal."],
  ["Quotations made simple", "Get clear pricing for bulk orders and corporate purchases."],
  ["Thoughtful sustainability", "Choose considered, eco-friendly options for conscious gifting."],
  ["Bulk orders, made easier", "Keep large gifting programmes organised from selection to delivery."],
];

export function HomePage() {
  const { products, status, retry } = useCatalogue();
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const hamperProducts = products.filter(
    (product) => product.product_id === "KOT014" || product.product_id === "KOT016",
  );

  useEffect(() => {
    if (products.length > 0) {
      const count = Math.min(products.length, 6);
      const diverse = Array.from({ length: count }, (_, index) =>
        products[Math.floor(index * products.length / count)],
      );
      setFeaturedProducts(diverse);
    }
  }, [products]);


  return (
    <>
      {/* HERO SECTION */}
      <section className="home-hero-premium">
        <div className="home-hero-premium__background" aria-hidden="true">
          <div className="home-hero-premium__gradient-1"></div>
          <div className="home-hero-premium__gradient-2"></div>
          <div className="home-hero-premium__gradient-3"></div>
        </div>

        <Container className="home-hero-premium__container">
          <div className="home-hero-premium__content">
            {/* Main Heading - No Logo Duplication */}
            <div className="home-hero-premium__branding">
              <p className="home-hero-premium__eyebrow"><span /> Thoughtful corporate gifting, made effortless</p>
              <h1 className="home-hero-premium__title">
                <span className="home-hero-premium__title-word home-hero-premium__title-word--1">
                  Corporate
                </span>
                <span className="home-hero-premium__title-word home-hero-premium__title-word--2">
                  Gifting,
                </span>
                <span className="home-hero-premium__title-word home-hero-premium__title-word--3">
                  Reimagined
                </span>
              </h1>
            </div>

            <p className="home-hero-premium__subtitle">
              Turn meaningful moments into beautifully curated gifts. Create a hamper that feels personal, with an easier way to plan every detail.
            </p>

            <div className="home-hero-premium__cta">
              <Link className="home-hero-premium__btn home-hero-premium__btn--primary" to="/create/new">
                Start Creating
              </Link>
              <Link className="home-hero-premium__btn home-hero-premium__btn--secondary" to="/explore">
                Explore Catalogue
              </Link>
            </div>
          </div>

          {/* Editorial gift guide visual */}
          <div className="home-gift-guide" aria-label="A thoughtfully curated Velora gift hamper">
            <div className="home-gift-guide__copy">
              <p className="home-gift-guide__eyebrow">THE VELORA GIFT GUIDE</p>
              <h2>Make every<br />moment memorable</h2>
              <span className="home-gift-guide__sparkle" aria-hidden="true">&#10022;</span>
            </div>
            <div className="home-gift-guide__product-stage">
              <img
                className="home-gift-guide__image"
                src="/assests/branding/hamper-box.png"
                alt="An open burgundy Velora gift hamper, ready to be filled with thoughtful gifts"
              />
              {hamperProducts.map((product, index) => {
                const image = getProductImageUrls(product);
                return (
                  <img
                    key={product.product_id}
                    className={`home-gift-guide__product home-gift-guide__product--${index + 1}`}
                    src={image.cutout ?? image.original ?? undefined}
                    alt={product.product_name}
                    title={product.product_name}
                  />
                );
              })}
            </div>
            <p className="home-gift-guide__caption">Thoughtfully chosen. Beautifully given.</p>
          </div>
        </Container>
      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="home-featured-section">
        <Container>
          <div className="home-featured-section__header">
            <div>
              <p className="home-featured-section__eyebrow">Curated Collection</p>
              <h2 className="home-featured-section__title">Premium Products from Our Catalogue</h2>
              <p className="home-featured-section__description">
                Handpicked items perfect for corporate gifting, from sustainable options to luxury collections
              </p>
            </div>
            <Link className="home-featured-section__link" to="/explore">
              View All Products <span>→</span>
            </Link>
          </div>

          <CatalogueGrid products={featuredProducts} status={status} retry={retry} />

          <div className="home-featured-section__cta">
            <Link className="home-featured-section__btn" to="/explore">
              Explore Full Catalogue
            </Link>
          </div>
        </Container>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="home-journey-section">
        <Container>
          <div className="home-journey-section__header">
            <p className="home-journey-section__eyebrow">Simple Process</p>
            <h2 className="home-journey-section__title">How Velora Works</h2>
            <p className="home-journey-section__description">
              Six simple steps to create perfect corporate gifts
            </p>
          </div>

          <div className="home-journey-grid">
            {journeySteps.map(([number, title, description], index) => (
              <div key={number} className="home-journey-card">
                <div className="home-journey-card__header">
                  <span className="home-journey-card__number">{number}</span>
                  {index < journeySteps.length - 1 && (
                    <div className="home-journey-card__connector"></div>
                  )}
                </div>
                <h3 className="home-journey-card__title">{title}</h3>
                <p className="home-journey-card__description">{description}</p>
              </div>
            ))}
          </div>

          <div className="home-journey-section__cta">
            <Link className="home-journey-section__btn" to="/create/new">
              Start Your Journey
            </Link>
          </div>
        </Container>
      </section>

      {/* CAPABILITIES SECTION */}
      <section className="home-capabilities-section">
        <Container>
          <div className="home-capabilities-section__header">
            <p className="home-capabilities-section__eyebrow">Why Choose Velora</p>
            <h2 className="home-capabilities-section__title">Powerful Features for Modern Gifting</h2>
          </div>

          <div className="home-capabilities-grid">
            {capabilities.map(([title, description]) => (
              <div key={title} className="home-capability-card">
                <h3 className="home-capability-card__title">{title}</h3>
                <p className="home-capability-card__description">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* OCCASIONS SECTION */}
      <section className="home-occasions-section">
        <Container>
          <div className="home-occasions-section__header">
            <p className="home-occasions-section__eyebrow">Perfect For Every Moment</p>
            <h2 className="home-occasions-section__title">Gifting for Every Occasion</h2>
            <p className="home-occasions-section__description">
              From employee appreciation to client relationships, we have the perfect gifts
            </p>
          </div>

          <div className="home-occasions-grid">
            {occasions.map(([title, description]) => (
              <div key={title} className="home-occasion-card">
                <div className="home-occasion-card__icon">🎯</div>
                <h3 className="home-occasion-card__title">{title}</h3>
                <p className="home-occasion-card__description">{description}</p>
                <Link to="/explore" className="home-occasion-card__link">
                  Explore <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* STATS SECTION */}
      <section className="home-stats-section">
        <Container>
          <div className="home-stats-grid">
            <div className="home-stat-card">
              <div className="home-stat-card__number">01</div>
              <div className="home-stat-card__label">Curated with care</div>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-card__number">02</div>
              <div className="home-stat-card__label">Designed around you</div>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-card__number">03</div>
              <div className="home-stat-card__label">Personal by nature</div>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-card__number">04</div>
              <div className="home-stat-card__label">Simple to organise</div>
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="home-final-cta">
        <Container>
          <div className="home-final-cta__content">
            <h2 className="home-final-cta__title">Ready to Transform Your Corporate Gifting?</h2>
            <p className="home-final-cta__description">
              Create a more thoughtful gifting experience, from the first idea to the final presentation.
            </p>
            <div className="home-final-cta__actions">
              <Link className="home-final-cta__btn home-final-cta__btn--primary" to="/create/new">
                Start Creating Now
              </Link>
              <Link className="home-final-cta__btn home-final-cta__btn--secondary" to="/explore">
                Browse Catalogue
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
