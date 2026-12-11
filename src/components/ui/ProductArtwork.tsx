import { useState } from "react";
import { getProductImageSources } from "@/services/catalogueImages";
import type { Product } from "@/types";

type ProductArtworkProduct = Pick<Product, "product_id" | "product_name" | "image_url_path">;

export function ProductImageFallback({
  productName,
  className = "",
  compact = false,
}: {
  productName: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={`velora-product-image-fallback${compact ? " velora-product-image-fallback--compact" : ""}${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={`Product image unavailable for ${productName}`}
    >
      <span className="velora-product-image-fallback__seal" aria-hidden="true">V</span>
      {!compact && <strong aria-hidden="true">VELORA</strong>}
      {!compact && <small aria-hidden="true">Thoughtful gifts, beautifully made</small>}
    </span>
  );
}

export function ProductArtwork({
  product,
  alt,
  className,
  loading = "lazy",
  decoding = "async",
  draggable = false,
  compactFallback = false,
}: {
  product: ProductArtworkProduct;
  alt?: string;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  draggable?: boolean;
  compactFallback?: boolean;
}) {
  const sources = getProductImageSources(product);
  const sourceKey = sources.join("|");
  const [failedSource, setFailedSource] = useState<{ key: string; index: number } | null>(null);
  const index = failedSource?.key === sourceKey ? failedSource.index : 0;
  const src = sources[index];

  if (!src) {
    return <ProductImageFallback productName={product.product_name} className={className} compact={compactFallback} />;
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt ?? product.product_name}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      onError={() => setFailedSource({ key: sourceKey, index: index + 1 })}
    />
  );
}
