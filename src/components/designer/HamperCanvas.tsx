import { useCallback, useRef, useState } from "react";
import { getProductImageUrls } from "@/services/catalogueImages";
import { ProductImageFallback } from "@/components/ui/ProductArtwork";
import {
  getDesignerCanvasAspectRatio,
  getDesignerProductBounds,
  getDesignerProductSize,
  type DesignerProduct,
} from "@/hooks/useDesignerState";
import type { PersonalisationConfig } from "@/types";

interface HamperCanvasProps {
  products: DesignerProduct[];
  onMove: (product_id: string, pos_x: number, pos_y: number) => void;
  onRemove: (product_id: string) => void;
  onDrop?: (product_id: string) => void;
  personalisation?: PersonalisationConfig;
  readOnly?: boolean;
}

interface DragState {
  product_id: string;
  startMouseX: number;
  startMouseY: number;
  startPosX: number;
  startPosY: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

// Shadow scale and opacity based on Y depth (lower = closer = stronger shadow)
function shadowProps(posY: number, productSize: number) {
  const depth = clamp((posY - 0.12) / 0.62, 0, 1);
  const opacity = 0.20 + depth * 0.25;
  const scaleX = productSize * (0.60 + depth * 0.20);
  const scaleY = scaleX * 0.22;
  return { opacity, scaleX, scaleY };
}

export function HamperCanvas({ products, onMove, onRemove, onDrop, personalisation, readOnly = false }: HamperCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<DragState | null>(null);
  const [dragOver, setDragOver] = useState(false);
  // Track which products have failed their cutout PNG (fall back to JPEG)
  const [cutoutErrors, setCutoutErrors] = useState<Set<string>>(new Set());
  // Track which products have failed even the JPEG fallback
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  const getCanvasRect = () => canvasRef.current?.getBoundingClientRect() ?? null;

  const handlePointerDown = useCallback(
    (e: React.PointerEvent, product: DesignerProduct) => {
      // The remove control is inside the draggable product card; let its
      // pointer/click events reach the button without starting a drag.
      if ((e.target as HTMLElement).closest(".hamper-product__remove")) return;
      e.preventDefault();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      setDragging({
        product_id: product.product_id,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startPosX: product.pos_x,
        startPosY: product.pos_y,
      });
    },
    []
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return;
      const rect = getCanvasRect();
      if (!rect) return;
      const dx = (e.clientX - dragging.startMouseX) / rect.width;
      const dy = (e.clientY - dragging.startMouseY) / rect.height;
      const product = products.find((item) => item.product_id === dragging.product_id);
      const bounds = getDesignerProductBounds(products.length, product?.size_scale ?? 1);
      const nx = clamp(dragging.startPosX + dx, bounds.minX, bounds.maxX);
      const ny = clamp(dragging.startPosY + dy, bounds.minY, bounds.maxY);
      onMove(dragging.product_id, nx, ny);
    },
    [dragging, onMove, products.length]
  );

  const handlePointerUp = useCallback(() => setDragging(null), []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => setDragOver(false), []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const productId = e.dataTransfer.getData("text/plain");
      if (productId && onDrop) onDrop(productId);
    },
    [onDrop]
  );

  const sorted = [...products].sort((a, b) => a.layer - b.layer);
  const baseProductSize = getDesignerProductSize(products.length);

  return (
    <div
      ref={canvasRef}
      className={`hamper-canvas${dragOver ? " hamper-canvas--drag-over" : ""}`}
      style={{ aspectRatio: getDesignerCanvasAspectRatio(products.length) }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label="Hamper composition canvas"
      role="region"
    >
      <div className="hamper-box" aria-hidden="true">
        <img src="/assests/branding/hamper-box.png" alt="" draggable={false} />
      </div>
      {personalisation && (
        <>
          <div className="hamper-brand-plaque" aria-label="Company branding">
            {personalisation.company_logo_data_url && (
              <img src={personalisation.company_logo_data_url} alt="" />
            )}
            {personalisation.company_name && <span>{personalisation.company_name}</span>}
          </div>
          {personalisation.ribbon_enabled && (
            <div className="hamper-ribbon-art" aria-hidden="true">
              <img src="/assests/branding/hamper-ribbon-cutout.png" alt="" draggable={false} />
            </div>
          )}
        </>
      )}

      {/* Fine filler curls peek from beneath each item without covering its image. */}
      {sorted.map((product) => (
        <div
          key={`filler-${product.product_id}`}
          className="hamper-product__filler"
          style={{
            left: `${product.pos_x * 100}%`,
            top: `${(product.pos_y + baseProductSize * (product.size_scale ?? 1) * 0.43) * 100}%`,
            width: `${baseProductSize * (product.size_scale ?? 1) * 0.72 * 100}%`,
            height: `${baseProductSize * (product.size_scale ?? 1) * 0.2 * 100}%`,
            zIndex: product.layer + 2,
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 120 44" preserveAspectRatio="none">
            <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
              <path d="M8 27 C15 15 27 17 29 27 C31 35 21 38 18 31 C16 26 23 23 27 28" stroke="#e8bec7" />
              <path d="M42 34 C48 24 59 23 63 31 C67 39 56 41 54 34 C53 29 60 27 64 31" stroke="#f3d9de" />
              <path d="M77 29 C83 18 95 18 98 27 C101 35 91 39 87 32 C85 27 92 24 97 28" stroke="#dca9b4" />
            </g>
          </svg>
        </div>
      ))}

      {/* Floor shadow ellipses — z-index 2, below products (z-index 3+) */}
      {sorted.map((product) => {
        const productSize = baseProductSize * (product.size_scale ?? 1);
        const { opacity, scaleX, scaleY } = shadowProps(product.pos_y, productSize);
        const isDraggingThis = dragging?.product_id === product.product_id;
        return (
          <div
            key={`shadow-${product.product_id}`}
            className="hamper-product__shadow"
            style={{
              left: `${product.pos_x * 100}%`,
              top: `${product.pos_y * 100}%`,
              width: `${scaleX * 100}%`,
              height: `${scaleY * 100}%`,
              opacity: isDraggingThis ? opacity * 0.35 : opacity,
              zIndex: product.layer + 2,
            }}
            aria-hidden="true"
          />
        );
      })}

      {/* Products — z-index 3+ */}
      {sorted.map((product) => {
        const { cutout, original } = getProductImageUrls(product);
        const hasCutoutError = cutoutErrors.has(product.product_id);
        const hasImageError = imageErrors.has(product.product_id);
        const isDraggingThis = dragging?.product_id === product.product_id;

        // Decide which URL to use
        const useCutout = cutout && !hasCutoutError;
        const useOriginal = original && !hasImageError;
        const showFallback = !useCutout && !useOriginal;

        return (
          <div
            key={product.product_id}
            className={`hamper-product${isDraggingThis ? " hamper-product--dragging" : ""}${useCutout ? " hamper-product--cutout" : ""}`}
            style={{
              left: `${product.pos_x * 100}%`,
              top: `${product.pos_y * 100}%`,
              width: `${baseProductSize * (product.size_scale ?? 1) * 100}%`,
              zIndex: product.layer + 3 + (isDraggingThis ? 20 : 0),
            }}
            onPointerDown={readOnly ? undefined : (e) => handlePointerDown(e, product)}
            title={product.product_name}
          >
            {!showFallback && (
              <img
                src={useCutout ? cutout! : original!}
                alt={product.product_name}
                draggable={false}
                onError={() => {
                  if (useCutout) {
                    // Cutout failed — try original JPEG
                    setCutoutErrors((prev) => new Set(prev).add(product.product_id));
                  } else {
                    // Original also failed — show text fallback
                    setImageErrors((prev) => new Set(prev).add(product.product_id));
                  }
                }}
              />
            )}
            {showFallback && (
              <ProductImageFallback productName={product.product_name} className="hamper-product__fallback" compact />
            )}
            {!readOnly && (
              <button
                className="hamper-product__remove"
                type="button"
                aria-label={`Remove ${product.product_name}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(product.product_id);
                }}
              >
                ×
              </button>
            )}
            {product.quantity_per_hamper > 1 && (
              <span className="hamper-product__qty">{product.quantity_per_hamper}</span>
            )}
          </div>
        );
      })}

      {products.length === 0 && (
        <div className="hamper-canvas__empty">
          <p>Drag products here or add them from the library</p>
        </div>
      )}
    </div>
  );
}
