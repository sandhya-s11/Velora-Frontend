import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { HamperCanvas } from "@/components/designer/HamperCanvas";
import { GreetingCard } from "@/components/designer/GreetingCard";
import { fromCatalogueProduct, useDesignerState } from "@/hooks/useDesignerState";
import { useCatalogue } from "@/hooks/useCatalogue";
import { useToast } from "@/contexts/ToastContext";
import { hamperApi } from "@/services/api";
import { getProductImageUrl } from "@/services/catalogueImages";
import { createHamperPayload } from "@/services/hamperPayload";
import {
  currentHamperIdKey,
  currentHamperNameKey,
  defaultPersonalisation,
  personalisationStorageKey,
  readPersonalisation,
  writePersonalisation,
} from "@/services/personalisation";
import type { PersonalisationConfig } from "@/types";
import { isAxiosError } from "axios";

function responseMessage(error: unknown) {
  if (isAxiosError<{ error?: string }>(error)) {
    return error.response?.data?.error ?? error.message;
  }
  return error instanceof Error ? error.message : "Unexpected error";
}

const maxLogoBytes = 2 * 1024 * 1024;
const maxSourceLogoBytes = 12 * 1024 * 1024;

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string"
      ? resolve(reader.result)
      : reject(new Error("The selected logo could not be read."));
    reader.onerror = () => reject(new Error("The selected logo could not be read."));
    reader.readAsDataURL(blob);
  });
}

async function prepareLogo(file: File): Promise<string> {
  if (file.size <= maxLogoBytes) return blobToDataUrl(file);

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();

    const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
    let scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    let quality = 0.92;

    for (let attempt = 0; attempt < 14; attempt += 1) {
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Logo optimization is unavailable in this browser.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const optimized = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, outputType, quality)
      );
      if (!optimized) throw new Error("The selected logo could not be optimized.");
      if (optimized.size <= maxLogoBytes) return blobToDataUrl(optimized);

      scale *= 0.78;
      quality = Math.max(0.58, quality - 0.04);
    }

    throw new Error("Choose a simpler logo image so it can be reduced below 2 MB.");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function PersonalisationPage() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const designer = useDesignerState();
  const catalogue = useCatalogue();
  const [settings, setSettings] = useState<PersonalisationConfig>(readPersonalisation);
  const [ribbonCreated, setRibbonCreated] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [hamperName, setHamperName] = useState(
    () => window.sessionStorage.getItem(currentHamperNameKey) ?? ""
  );
  const [saving, setSaving] = useState(false);
  const [logoError, setLogoError] = useState("");
  const [hamperId, setHamperId] = useState(
    () => window.sessionStorage.getItem(currentHamperIdKey)
  );

  const updateSettings = (updates: Partial<PersonalisationConfig>) => {
    setSettings((previous) => {
      const next = { ...previous, ...updates };
      writePersonalisation(next);
      return next;
    });
  };

  const chooseLogo = (file?: File) => {
    setLogoError("");
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setLogoError("Choose a PNG, JPG, or JPEG image.");
      return;
    }
    if (file.size > maxSourceLogoBytes) {
      setLogoError("Choose a logo file smaller than 12 MB.");
      return;
    }
    void prepareLogo(file)
      .then((dataUrl) => updateSettings({ company_logo_data_url: dataUrl }))
      .catch((error: unknown) => {
        setLogoError(error instanceof Error ? error.message : "The selected logo could not be processed.");
      });
  };

  const save = async (asNew = false): Promise<boolean> => {
    if (!hamperName.trim()) {
      notify("Enter a name for your hamper before saving.", "error");
      return false;
    }
    if (designer.state.products.length === 0) {
      notify("Add at least one product before saving this hamper.", "error");
      return false;
    }
    setSaving(true);
    try {
      const savedSettings = { ...settings, ribbon_enabled: ribbonCreated };
      const payload = createHamperPayload(hamperName, designer.state, savedSettings);
      const result = !asNew && hamperId
        ? await hamperApi.update(hamperId, payload)
        : await hamperApi.save(payload);
      const id = result.id ?? result._id;
      if (!id) throw new Error("The server saved the hamper but did not return its identifier.");
      window.sessionStorage.setItem(currentHamperIdKey, id);
      window.sessionStorage.setItem(currentHamperNameKey, payload.name ?? "Untitled hamper");
      writePersonalisation(savedSettings);
      setSettings(savedSettings);
      setHamperId(id);
      setHamperName(payload.name ?? "Untitled hamper");
      notify(asNew ? "A new hamper copy was saved." : "Hamper saved successfully.", "success");
      return true;
    } catch (error) {
      notify(`Could not save hamper: ${responseMessage(error)}`, "error");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveAndPreview = async () => {
    if (await save()) navigate("/create/preview");
  };

  const inHamper = new Set(designer.state.products.map((product) => product.product_id));
  const filteredProducts = catalogue.products.filter((product) =>
    product.product_name.toLowerCase().includes(productSearch.toLowerCase()) ||
    product.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <main className="personalisation-page">
      <header className="personalisation-header">
        <div>
          <p className="eyebrow">Gifting journey · Step 4 of 7</p>
          <h1>Personalisation Studio</h1>
          <p>Make every detail feel considered. Your product selection and arrangement stay unchanged.</p>
        </div>
        <div className="personalisation-header__actions">
          <Button variant="secondary" onClick={() => navigate("/create/designer")}>← Back to designer</Button>
          <Button variant="secondary" onClick={() => navigate("/dashboard/saved-hampers")}>My saved hampers</Button>
        </div>
      </header>

      <div className="personalisation-layout">
        <div className="personalisation-options">
          <section className="personalisation-section">
            <p className="eyebrow">01 · Company branding</p>
            <h2>A signature touch</h2>
            <label className="personalisation-field">
              <span>Company name</span>
              <input
                className="form-control"
                maxLength={120}
                value={settings.company_name}
                onChange={(event) => updateSettings({ company_name: event.target.value })}
                placeholder="Your company"
              />
            </label>
            <label className="personalisation-field">
              <span>Company logo <small>PNG, JPG, or JPEG · optimized to under 2 MB</small></span>
              <input
                className="form-control"
                type="file"
                accept="image/png,image/jpeg,.png,.jpg,.jpeg"
                onChange={(event) => {
                  chooseLogo(event.target.files?.[0]);
                  event.currentTarget.value = "";
                }}
                aria-label="Upload company logo"
              />
            </label>
            {logoError && <p className="personalisation-error" role="alert">{logoError}</p>}
            {settings.company_logo_data_url && (
              <div className="personalisation-logo-preview">
                <img src={settings.company_logo_data_url} alt="Applied company logo" />
                <Button
                  type="button"
                  variant="text"
                  onClick={() => {
                    updateSettings({ company_logo_data_url: null });
                    setLogoError("");
                  }}
                >
                  Remove logo
                </Button>
              </div>
            )}
          </section>

          <section className="personalisation-section">
            <p className="eyebrow">02 · Gift card</p>
            <h2>Words that matter</h2>
            <label className="personalisation-field">
              <span>Message for your burgundy greeting card</span>
              <textarea
                className="form-control"
                maxLength={180}
                rows={4}
                value={settings.gift_card_message}
                onChange={(event) => updateSettings({ gift_card_message: event.target.value })}
                placeholder="Write a thoughtful note…"
              />
            </label>
            <div className="personalisation-fields-row">
              <label className="personalisation-field">
                <span>Typography</span>
                <select
                  className="form-control"
                  value={settings.gift_card_font}
                  onChange={(event) => updateSettings({
                    gift_card_font: event.target.value as PersonalisationConfig["gift_card_font"],
                  })}
                >
                  <option value="serif">Classic serif</option>
                  <option value="sans">Modern sans</option>
                  <option value="script">Soft script</option>
                </select>
              </label>
              <label className="personalisation-field">
                <span>Text alignment</span>
                <select
                  className="form-control"
                  value={settings.gift_card_alignment}
                  onChange={(event) => updateSettings({
                    gift_card_alignment: event.target.value as PersonalisationConfig["gift_card_alignment"],
                  })}
                >
                  <option value="left">Left</option>
                  <option value="center">Centre</option>
                  <option value="right">Right</option>
                </select>
              </label>
            </div>
            {(settings.gift_card_message || settings.company_name) && (
              <Button variant="text" onClick={() => updateSettings({
                gift_card_message: "",
                gift_card_template: defaultPersonalisation.gift_card_template,
                gift_card_font: defaultPersonalisation.gift_card_font,
                gift_card_alignment: defaultPersonalisation.gift_card_alignment,
              })}>
                Remove message and reset card
              </Button>
            )}
          </section>

          <section className="personalisation-section personalisation-product-library">
            <p className="eyebrow">03 · Products</p>
            <h2>Add or remove products</h2>
            <p className="personalisation-product-library__hint">Add products here or remove them directly from the hamper preview.</p>
            <input
              className="form-control"
              type="search"
              value={productSearch}
              onChange={(event) => setProductSearch(event.target.value)}
              placeholder="Search products…"
              aria-label="Search products to add"
            />
            {catalogue.status === "loading" && <p role="status">Loading products…</p>}
            {catalogue.status === "error" && (
              <div className="designer-library__status">
                <p>Could not load products.</p>
                <Button variant="secondary" onClick={catalogue.retry}>Retry</Button>
              </div>
            )}
            {catalogue.status === "ready" && (
              <ul className="designer-library__list">
                {filteredProducts.map((product) => {
                  const added = inHamper.has(product.product_id);
                  const imageUrl = getProductImageUrl(product);
                  return (
                    <li className={`designer-library__item${added ? " designer-library__item--added" : ""}`} key={product.product_id}>
                      <div className="designer-library__item-image">
                        {imageUrl ? <img src={imageUrl} alt="" loading="lazy" /> : (
                          <span className="designer-library__item-initials">{product.product_name.slice(0, 2).toUpperCase()}</span>
                        )}
                      </div>
                      <div className="designer-library__item-info">
                        <p className="designer-library__item-name">{product.product_name}</p>
                        <p className="designer-library__item-meta">{product.category} · ₹{product.listed_sale_price_inr.toLocaleString("en-IN")}</p>
                      </div>
                      <button
                        type="button"
                        className={`designer-library__add-btn${added ? " designer-library__add-btn--added" : ""}`}
                        disabled={added}
                        onClick={() => designer.addProduct(fromCatalogueProduct(product, designer.state.products.length))}
                        aria-label={added ? `${product.product_name} is in the hamper` : `Add ${product.product_name} to hamper`}
                      >
                        {added ? "✓" : "+"}
                      </button>
                    </li>
                  );
                })}
                {filteredProducts.length === 0 && <li className="designer-library__status">No products match your search.</li>}
              </ul>
            )}
          </section>

          <section className="personalisation-section personalisation-section--save">
            <p className="eyebrow">04 · Create your hamper</p>
            <Button
              variant="primary"
              fullWidth
              className="personalisation-create-hamper"
              disabled={ribbonCreated}
              onClick={() => {
                setRibbonCreated(true);
                updateSettings({ ribbon_enabled: true });
              }}
            >
              {ribbonCreated ? "Hamper created ✓" : "✦ Create hamper"}
            </Button>
            <label className="personalisation-field">
              <span>Hamper name</span>
              <input
                className="form-control"
                maxLength={80}
                value={hamperName}
                onChange={(event) => {
                  setHamperName(event.target.value);
                  window.sessionStorage.setItem(currentHamperNameKey, event.target.value);
                }}
                placeholder="e.g. Year-end appreciation"
              />
            </label>
            <Button variant="primary" fullWidth disabled={saving} onClick={() => void save()}>
              {saving ? "Saving…" : hamperId ? "Update Hamper" : "Save Hamper"}
            </Button>
            {hamperId && (
              <Button variant="secondary" fullWidth disabled={saving} onClick={() => void save(true)}>
                Save as New Hamper
              </Button>
            )}
            <Button variant="primary" fullWidth disabled={saving} onClick={() => void saveAndPreview()}>
              {saving ? "Saving…" : "Continue to final preview"}
            </Button>
          </section>
        </div>

        <section className="personalisation-preview" aria-label="Personalised hamper preview">
          <div className="personalisation-preview__heading">
            <div>
              <p className="eyebrow">Live preview</p>
              <h2>Your hamper, with a personal touch</h2>
            </div>
            <span>{designer.state.products.length} products</span>
          </div>
          <div className="personalisation-preview__canvas">
            <HamperCanvas
              products={designer.state.products}
              onMove={designer.moveProduct}
              onRemove={designer.removeProduct}
              personalisation={{ ...settings, ribbon_enabled: ribbonCreated }}
            />
          </div>
          <GreetingCard settings={settings} />
        </section>
      </div>
    </main>
  );
}
