import type { Product } from "@/types";

const CUTOUT_IDS = new Set([
  "KOT001", "KOT002", "KOT003", "KOT004", "KOT005", "KOT006", "KOT007", "KOT008", "KOT009", "KOT010",
  "KOT011", "KOT012", "KOT013", "KOT014", "KOT015", "KOT016", "KOT017", "KOT018", "KOT019", "KOT020",
  "KOT021", "KOT022", "KOT023", "KOT024", "KOT025", "KOT026", "KOT027", "KOT028", "KOT029", "KOT030",
]);

type ProductImageSource = Pick<Product, "product_id" | "image_url_path">;

function localCutout(productId: string): string | null {
  const id = productId.trim().toUpperCase();
  return CUTOUT_IDS.has(id) ? `/images/cutouts/${id}.png` : null;
}

function absoluteImageUrl(imagePath?: string): string | null {
  const value = imagePath?.trim();
  if (!value || !/^(https?:)?\/\//i.test(value)) return null;

  try {
    const url = new URL(value, typeof window === "undefined" ? "https://velora.invalid" : window.location.origin);
    const hostname = url.hostname.toLowerCase();
    const isLocalhost = hostname === "localhost" || hostname.endsWith(".localhost") ||
      hostname === "127.0.0.1" || hostname === "0.0.0.0" || hostname === "[::1]";
    if (!(["http:", "https:"].includes(url.protocol)) || isLocalhost) return null;
    if (typeof window !== "undefined" && window.location.protocol === "https:" && url.protocol !== "https:") return null;
    return url.href;
  } catch {
    return null;
  }
}

/**
 * Browser-loadable sources in preference order. Catalogue-relative paths like
 * `images/KOT001.jpg` refer to backend files that are not hosted by Vercel, so
 * use the matching checked-in frontend cutout instead.
 */
export function getProductImageSources(product: ProductImageSource): string[] {
  const external = absoluteImageUrl(product.image_url_path);
  const cutout = localCutout(product.product_id);
  return [...new Set([external, cutout].filter((source): source is string => Boolean(source)))];
}

export function getProductImageUrl(product: ProductImageSource): string | null {
  return getProductImageSources(product)[0] ?? null;
}

/** Used by the hamper canvas, which prefers transparent cutouts over catalogue originals. */
export function getProductImageUrls(
  product: ProductImageSource
): { cutout: string | null; original: string | null } {
  return {
    cutout: localCutout(product.product_id),
    original: absoluteImageUrl(product.image_url_path),
  };
}
