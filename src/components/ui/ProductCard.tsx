import { Button } from "./Button";
import type { Product } from "@/types";
import { Card } from "./Card";
import { ProductArtwork } from "./ProductArtwork";

type CardProduct = Pick<
  Product,
  "product_id" | "product_name" | "category" | "listed_sale_price_inr" | "price_usage_note" | "image_url_path"
>;

export function ProductCard<T extends CardProduct>({
  product,
  onSelect,
}: {
  product: T;
  onSelect?: (product: T) => void;
}) {
  return (
    <Card className="product-card">
      <div className="product-card__image">
        <ProductArtwork product={product} />
      </div>
      <div className="product-card__content">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.product_name}</h3>
        <p className="product-card__price">
          ₹{product.listed_sale_price_inr.toLocaleString("en-IN")}
        </p>
        {onSelect && (
          <Button variant="secondary" onClick={() => onSelect(product)}>
            View product details
          </Button>
        )}
      </div>
    </Card>
  );
}
