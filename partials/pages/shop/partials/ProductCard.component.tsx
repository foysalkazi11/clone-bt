'use client';
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import type { Product, ProductVariant, ShopCampaign } from 'types/product.types';
import { useCart } from 'hooks/api/useCart';
import { getEffectivePrice, hasDiscount } from 'utils/shop/applyDiscounts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEye, faPlus, faXmark,
  faChevronLeft, faChevronRight, faChevronDown, faChevronUp,
} from '@fortawesome/pro-solid-svg-icons';
import styles from '../shop.module.scss';

// ── Config ────────────────────────────────────────────────────────────────────

export interface ProductCardConfig {
  showDescriptionExcerpt?: boolean;  // default: true
  showVariantSwatches?: boolean;     // default: true
  /** default: '1/1'; auto '3/4' for Printify when omitted */
  imageAspect?: '1/1' | '4/3' | '3/4';
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const COLOR_MAP: Record<string, string> = {
  // basics
  black: '#111', white: '#f5f5f5', navy: '#1a2c5b', red: '#dc2626',
  blue: '#2563eb', green: '#16a34a', gray: '#6b7280', grey: '#6b7280',
  yellow: '#fbbf24', orange: '#f97316', pink: '#ec4899', purple: '#9333ea',
  brown: '#92400e', tan: '#d4b896', cream: '#fffdd0', teal: '#0d9488',
  maroon: '#7f1d1d', olive: '#65a30d', coral: '#fb7185', lavender: '#c4b5fd',
  charcoal: '#374151', beige: '#e5d5b5', gold: '#d97706', silver: '#9ca3af',
  // printify compound names
  'dark grey': '#374151', 'dark gray': '#374151',
  'sport grey': '#9ca3af', 'sport gray': '#9ca3af',
  'heather grey': '#9ca3af', 'heather gray': '#9ca3af',
  'athletic heather': '#b0b8c1',
  'dark heather': '#4b5563',
  'heather navy': '#2d3f6b', 'heather blue': '#5b89c8',
  'heather red': '#c0392b', 'heather green': '#4a8c5c',
  'heather purple': '#7e57c2', 'heather raspberry': '#c0456e',
  'heather black': '#2d2d2d', 'heather charcoal': '#4a4a4a',
  'heather orange': '#e8813a', 'heather yellow': '#e6c96b',
  'heather teal': '#2a8a87',
  'light blue': '#93c5fd', 'royal blue': '#1d4ed8', 'true royal': '#1d4ed8',
  'carolina blue': '#5ba4cf', 'caribbean blue': '#0ea5c9',
  'cobalt': '#1e40af', 'sapphire': '#1e3a8a', 'electric blue': '#3b82f6',
  'dark navy': '#0f172a', 'midnight': '#1e1b4b', 'indigo': '#4f46e5',
  'forest green': '#166534', 'kelly green': '#15803d', 'irish green': '#22c55e',
  'military green': '#4d5d2a', 'dark green': '#14532d',
  'lime': '#a3e635', 'mint': '#6ee7b7',
  'light pink': '#fbcfe8', 'hot pink': '#ec4899', 'dusty rose': '#d4a0a0',
  'mauve': '#c08080', 'fuchsia': '#d946ef', 'raspberry': '#be185d',
  'neon pink': '#f72585', 'neon green': '#39ff14', 'neon yellow': '#fff01f',
  'brick': '#b91c1c', 'rust': '#c2410c', 'burnt orange': '#c2410c',
  'mustard': '#d97706', 'old gold': '#b45309', 'autumn': '#c2622d',
  'natural': '#fef9c3', 'ivory': '#fffff0', 'off white': '#f9f6f0',
  'vintage white': '#f5f0e8', 'soft cream': '#fff8e7',
  'ash': '#d1d5db', 'smoke': '#6b7280', 'slate': '#475569',
  'stone': '#78716c', 'pebble': '#a8a29e', 'sand': '#d4b896',
  'light yellow': '#fef08a', 'lemon': '#fef08a',
  'cardinal': '#9b1c1c', 'cardinal red': '#9b1c1c',
  'dark chocolate': '#3b1f0a', 'chocolate': '#6b3f1f',
  'purple rush': '#7e22ce', 'orchid': '#c084fc',
  'aqua': '#22d3ee', 'jade': '#10b981', 'turquoise': '#06b6d4',
  'dark red': '#991b1b', 'wine': '#7c1d2e', 'burgundy': '#6b1c30',
};

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
    .replace(/<li>/gi, '• ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

interface DescriptionSections {
  main: string;
  specs: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

function parseDescriptionSections(html: string): DescriptionSections {
  const text = stripHtml(html);
  const result: DescriptionSections = { main: text, specs: [], faqs: [] };

  const parts = text.split(/^##\s+(.+)$/m);
  if (parts.length < 3) return result;

  result.main = parts[0].trim();

  for (let i = 1; i < parts.length - 1; i += 2) {
    const heading = parts[i].trim().toLowerCase();
    const body = (parts[i + 1] ?? '').trim();

    if (heading === 'specs' || heading === 'specifications') {
      body.split('\n').forEach((line) => {
        const m = line.match(/^\*{0,2}(.+?)\*{0,2}:\s*(.+)$/);
        if (m) result.specs.push({ label: m[1].trim(), value: m[2].trim() });
      });
    } else if (heading === 'faq' || heading === 'faqs') {
      const re = /\[([^\]]+)\]\s*\{([^}]+)\}/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(body)) !== null) {
        result.faqs.push({ question: m[1].trim(), answer: m[2].trim() });
      }
    }
  }

  return result;
}

function extractVariantDimensions(variants: ProductVariant[]): { colors: string[]; sizes: string[] } {
  const colors = new Set<string>();
  const sizes = new Set<string>();
  variants.forEach((v) => {
    const parts = v.label.split('/').map((p) => p.trim());
    if (parts.length === 2) {
      sizes.add(parts[0]);
      colors.add(parts[1]);
    }
  });
  return { colors: Array.from(colors), sizes: Array.from(sizes) };
}

function colorDot(name: string): string {
  const key = name.toLowerCase();
  return COLOR_MAP[key] ?? '#9ca3af';
}

function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function discountPercent(base: number, effective: number): number {
  return Math.round((1 - effective / base) * 100);
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TextBlock({ text, clamp }: { text: string; clamp?: boolean }): React.ReactElement {
  const lines = text.split('\n');
  return (
    <p className={clamp ? styles.productCard__desc : styles.productCard__descFull}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>{line}{i < lines.length - 1 && <br />}</React.Fragment>
      ))}
    </p>
  );
}

function FaqItem({ question, answer }: { question: string; answer: string }): React.ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <button
        type="button"
        className={styles.faqQuestion}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span>{question}</span>
        <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} className={styles.faqIcon} />
      </button>
      {open && <div className={styles.faqAnswer}>{answer}</div>}
    </div>
  );
}

// ── ProductDetailPage ─────────────────────────────────────────────────────────

interface DetailPageProps {
  product: Product;
  images: string[];
  campaigns: ShopCampaign[];
  availableVariants: ProductVariant[];
  effectivePrice: number;
  discounted: boolean;
  soldOut: boolean;
  isLimited: boolean;
  onAddToCart: (variant: ProductVariant, qty: number) => void;
  onClose: () => void;
}

const ProductDetailPage = ({
  product,
  images,
  campaigns,
  availableVariants,
  effectivePrice,
  discounted,
  soldOut,
  isLimited,
  onAddToCart,
  onClose,
}: DetailPageProps): React.ReactElement => {
  const [imageIndex, setImageIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const { colors, sizes } = extractVariantDimensions(availableVariants);
  const hasMatrix = colors.length > 0 && sizes.length > 0;

  const [selectedColor, setSelectedColor] = useState<string>(colors[0] ?? '');
  const [selectedSize, setSelectedSize] = useState<string>(sizes[0] ?? '');
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    availableVariants[0] ?? null,
  );

  const selectColor = (color: string): void => {
    setSelectedColor(color);
    const v = availableVariants.find((av) => {
      const parts = av.label.split('/').map((p) => p.trim());
      return parts[0] === selectedSize && parts[1] === color;
    }) ?? availableVariants.find((av) => av.label.includes(color)) ?? null;
    setSelectedVariant(v);
  };

  const selectSize = (size: string): void => {
    setSelectedSize(size);
    const v = availableVariants.find((av) => {
      const parts = av.label.split('/').map((p) => p.trim());
      return parts[0] === size && parts[1] === selectedColor;
    }) ?? availableVariants.find((av) => av.label.includes(size)) ?? null;
    setSelectedVariant(v);
  };

  const isSizeAvailable = (size: string): boolean =>
    availableVariants.some((av) => {
      const parts = av.label.split('/').map((p) => p.trim());
      return parts[0] === size && (selectedColor ? parts[1] === selectedColor : true);
    });

  const sections = product.description ? parseDescriptionSections(product.description) : null;
  const hasSpecs = (sections?.specs.length ?? 0) > 0;
  const hasFaqs = (sections?.faqs.length ?? 0) > 0;
  const tabs = [
    { id: 'description', label: 'Description' },
    ...(hasSpecs ? [{ id: 'specs', label: 'Specs' }] : []),
    ...(hasFaqs ? [{ id: 'faq', label: 'FAQs' }] : []),
  ] as const;
  type TabId = (typeof tabs)[number]['id'];
  const showTabBar = tabs.length > 1;
  const [activeTab, setActiveTab] = useState<TabId>('description');

  const isPrintify = product.fulfillmentType === 'PRINTIFY';
  const isNew = product.tags?.includes('new') ?? false;
  const pct = discounted ? discountPercent(product.basePrice, effectivePrice) : 0;

  const prev = (): void => setImageIndex((i) => (i - 1 + images.length) % images.length);
  const next = (): void => setImageIndex((i) => (i + 1) % images.length);

  const handleKey = (e: React.KeyboardEvent): void => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className={styles.detailOverlay}
      onClick={onClose}
      onKeyDown={handleKey}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className={styles.detailPanel} onClick={(e) => e.stopPropagation()}>
        <button type="button" className={styles.detailClose} onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <div className={styles.detailLayout}>
          {/* ── Gallery ── */}
          <div className={styles.detailGallery}>
            <div className={styles.detailMainImage}>
              {images.length > 0 ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={images[imageIndex]} alt={product.name} />
              ) : (
                <div className={styles.productCard__imagePlaceholder} aria-hidden="true" />
              )}
              {images.length > 1 && (
                <>
                  <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--prev']}`} onClick={prev} aria-label="Previous image">
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                  <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--next']}`} onClick={next} aria-label="Next image">
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className={styles.detailThumbs}>
                {images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.detailThumb} ${i === imageIndex ? styles['detailThumb--active'] : ''}`}
                    onClick={() => setImageIndex(i)}
                    aria-label={`View image ${i + 1}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info + Tabs ── */}
          <div className={styles.detailInfo}>
            {/* Badges */}
            {(soldOut || discounted || isLimited || isNew || isPrintify) && (
              <div className={`${styles.productCard__badges} ${styles['productCard__badges--inline']}`}>
                {soldOut && <span className={`${styles.productCard__badge} ${styles['productCard__badge--soldOut']}`}>Sold Out</span>}
                {!soldOut && discounted && <span className={`${styles.productCard__badge} ${styles['productCard__badge--sale']}`}>Sale</span>}
                {!soldOut && isLimited && <span className={`${styles.productCard__badge} ${styles['productCard__badge--limited']}`}>Limited</span>}
                {isNew && <span className={`${styles.productCard__badge} ${styles['productCard__badge--new']}`}>New</span>}
                {isPrintify && !soldOut && <span className={`${styles.productCard__badge} ${styles['productCard__badge--mto']}`}>Made to Order</span>}
              </div>
            )}

            <h1 className={styles.detailTitle}>{product.name}</h1>

            <div className={styles.detailPrice}>
              {discounted ? (
                <>
                  <span className={styles.productCard__originalPrice}>{formatPrice(product.basePrice)}</span>
                  <span className={`${styles.detailSalePrice} ${styles['detailSalePrice--discounted']}`}>{formatPrice(effectivePrice)}</span>
                  <span className={styles.detailDiscountPill}>-{pct}%</span>
                </>
              ) : (
                <span className={styles.detailSalePrice}>{formatPrice(effectivePrice)}</span>
              )}
            </div>

            {/* Color pills */}
            {hasMatrix && colors.length > 0 && (
              <div className={styles.detailVariantGroup}>
                <span className={styles.detailVariantLabel}>
                  Color: <strong>{selectedColor}</strong>
                </span>
                <div className={styles.detailPills}>
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`${styles.detailColorPill} ${color === selectedColor ? styles['detailColorPill--active'] : ''}`}
                      onClick={() => selectColor(color)}
                      aria-label={color}
                      style={{ '--dot-color': colorDot(color) } as React.CSSProperties}
                    >
                      <span className={styles.detailColorDot} />
                      <span>{color}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size pills */}
            {hasMatrix && sizes.length > 0 && (
              <div className={styles.detailVariantGroup}>
                <span className={styles.detailVariantLabel}>Size</span>
                <div className={styles.detailPills}>
                  {sizes.map((size) => {
                    const avail = isSizeAvailable(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`${styles.detailSizePill} ${size === selectedSize ? styles['detailSizePill--active'] : ''} ${!avail ? styles['detailSizePill--unavailable'] : ''}`}
                        onClick={() => avail && selectSize(size)}
                        aria-label={`Size ${size}${!avail ? ' (unavailable)' : ''}`}
                        aria-disabled={!avail}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Fallback dropdown when labels don't match Size / Color pattern */}
            {!hasMatrix && availableVariants.length > 1 && (
              <div className={styles.detailVariantGroup}>
                <span className={styles.detailVariantLabel}>Variant</span>
                <select
                  className={styles.variantSelect}
                  value={selectedVariant?.id ?? ''}
                  onChange={(e) => {
                    const v = availableVariants.find((av) => av.id === e.target.value) ?? null;
                    setSelectedVariant(v);
                  }}
                  aria-label="Select variant"
                >
                  {availableVariants.map((v) => (
                    <option key={v.id} value={v.id}>{v.label} — {formatPrice(v.price)}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Qty + CTA */}
            <div className={styles.detailActions}>
              <div className={styles.detailQty}>
                <button
                  type="button"
                  className={styles.detailQtyBtn}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >−</button>
                <span className={styles.detailQtyCount}>{qty}</span>
                <button
                  type="button"
                  className={styles.detailQtyBtn}
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>
              <button
                type="button"
                className={styles.detailAddToCart}
                disabled={!selectedVariant || soldOut}
                onClick={() => { if (selectedVariant) onAddToCart(selectedVariant, qty); }}
                aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
              >
                {soldOut ? 'Sold Out' : 'Add to Cart'}
              </button>
            </div>

            {isPrintify && !soldOut && (
              <p className={styles.detailFulfillmentNote}>Made to Order · Ships in 3–5 business days</p>
            )}

            {/* ── Tabs ── */}
            <div className={styles.detailTabs}>
              {showTabBar && (
                <div className={styles.detailTabNav} role="tablist">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={`${styles.detailTabBtn} ${activeTab === tab.id ? styles['detailTabBtn--active'] : ''}`}
                      onClick={() => setActiveTab(tab.id as TabId)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              <div className={styles.detailTabContent} role="tabpanel">
                {activeTab === 'description' && sections && (
                  <TextBlock text={sections.main} />
                )}
                {activeTab === 'description' && !sections && product.description && (
                  <TextBlock text={stripHtml(product.description)} />
                )}

                {activeTab === 'specs' && hasSpecs && (
                  <table className={styles.specsTable}>
                    <tbody>
                      {sections!.specs.map((row, i) => (
                        <tr key={i} className={styles.specsRow}>
                          <td className={styles.specsLabel}>{row.label}</td>
                          <td className={styles.specsValue}>{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'faq' && hasFaqs && (
                  <div className={styles.faqList}>
                    {sections!.faqs.map((item, i) => (
                      <FaqItem key={i} question={item.question} answer={item.answer} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── ProductCard ───────────────────────────────────────────────────────────────

interface ProductCardProps {
  product: Product;
  campaigns: ShopCampaign[];
  config?: ProductCardConfig;
}

export const ProductCard = ({ product, campaigns, config = {} }: ProductCardProps): React.ReactElement => {
  const { addItem } = useCart();
  const availableVariants = (product.variants ?? []).filter((v) => v.isAvailable !== false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(availableVariants[0] ?? null);
  const [imageIndex, setImageIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);

  const effectivePrice = getEffectivePrice(product, campaigns);
  const discounted = hasDiscount(product, campaigns);
  const soldOut = availableVariants.length === 0;
  const isLimited = product.totalInventory !== undefined && product.totalInventory <= 10;
  const isNew = product.tags?.includes('new') ?? false;
  const isPrintify = product.fulfillmentType === 'PRINTIFY';
  const images = product.images?.length ? product.images : [];

  const showDescriptionExcerpt = config.showDescriptionExcerpt ?? true;
  const showVariantSwatches = config.showVariantSwatches ?? true;
  const imageAspect = config.imageAspect ?? '1/1';

  const activeCampaign = campaigns
    .filter((c) => c.isActive && c.productIds.includes(product._id))
    .find((c) => c.discounts.length > 0);

  const handleAddToCart = (variant: ProductVariant | null = selectedVariant, qty = 1): void => {
    if (!variant) return;
    for (let i = 0; i < qty; i++) {
      addItem({
        productId: product._id,
        variantId: variant.id,
        name: product.name,
        variantLabel: variant.label,
        price: effectivePrice,
        basePrice: product.basePrice,
        campaignId: activeCampaign?._id,
        fulfillmentType: product.fulfillmentType,
        pickupAvailable: product.pickupAvailable,
        shippingRate: product.shippingRate,
        quantity: 1,
        image: images[0],
      });
    }
  };

  const prevImage = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setImageIndex((i) => (i - 1 + images.length) % images.length);
  };
  const nextImage = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setImageIndex((i) => (i + 1) % images.length);
  };

  // Color swatches — informational only
  const { colors } = extractVariantDimensions(availableVariants);
  const swatchColors = colors.slice(0, 4);
  const swatchOverflow = colors.length - swatchColors.length;

  const aspectClass = imageAspect === '3/4'
    ? styles['productCard__image--portrait']
    : imageAspect === '4/3'
      ? styles['productCard__image--landscape']
      : styles['productCard__image--square'];

  return (
    <>
      <div className={styles.productCard}>
        {/* Image zone */}
        <div className={styles.productCard__imageWrap}>
          {(soldOut || discounted || isLimited || isNew || isPrintify) && (
            <div className={styles.productCard__badges}>
              {soldOut && <span className={`${styles.productCard__badge} ${styles['productCard__badge--soldOut']}`}>Sold Out</span>}
              {!soldOut && discounted && <span className={`${styles.productCard__badge} ${styles['productCard__badge--sale']}`}>Sale</span>}
              {!soldOut && isLimited && <span className={`${styles.productCard__badge} ${styles['productCard__badge--limited']}`}>Limited</span>}
              {isNew && <span className={`${styles.productCard__badge} ${styles['productCard__badge--new']}`}>New</span>}
              {isPrintify && !soldOut && <span className={`${styles.productCard__badge} ${styles['productCard__badge--mto']}`}>MTO</span>}
            </div>
          )}

          <div className={`${styles.productCard__image} ${aspectClass}`}>
            {images.length > 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images[imageIndex]} alt={product.name} />
            ) : (
              <div className={styles.productCard__imagePlaceholder} aria-hidden="true" />
            )}

            {images.length > 1 && (
              <>
                <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--prev']}`} onClick={prevImage} aria-label="Previous image">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--next']}`} onClick={nextImage} aria-label="Next image">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </>
            )}

            <div className={styles.productCard__overlay}>
              <button
                type="button"
                className={styles.productCard__overlayBtn}
                onClick={() => setDetailOpen(true)}
                aria-label={`View details for ${product.name}`}
              >
                <FontAwesomeIcon icon={faEye} />
                <span>View Details</span>
              </button>
            </div>
          </div>

          {images.length > 1 && (
            <div className={styles.productCard__dots}>
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.productCard__dot} ${i === imageIndex ? styles['productCard__dot--active'] : ''}`}
                  onClick={() => setImageIndex(i)}
                  aria-label={`View image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className={styles.productCard__body}>
          <h3 className={styles.productCard__name}>{product.name}</h3>

          {showDescriptionExcerpt && product.description && (
            <TextBlock text={stripHtml(product.description).split('\n')[0] ?? ''} clamp />
          )}

          {showVariantSwatches && swatchColors.length > 0 && (
            <div className={styles.productCard__swatches}>
              {swatchColors.map((color) => (
                <span
                  key={color}
                  className={styles.productCard__swatch}
                  style={{ background: colorDot(color) }}
                  title={color}
                  aria-label={color}
                />
              ))}
              {swatchOverflow > 0 && (
                <span className={styles.productCard__swatchOverflow}>+{swatchOverflow}</span>
              )}
            </div>
          )}

          <div className={styles.productCard__price}>
            {discounted ? (
              <>
                <span className={styles.productCard__originalPrice}>{formatPrice(product.basePrice)}</span>
                <span className={styles.productCard__salePrice}>{formatPrice(effectivePrice)}</span>
              </>
            ) : (
              <span>{formatPrice(effectivePrice)}</span>
            )}
          </div>

          {!showVariantSwatches && availableVariants.length > 1 && (
            <select
              className={styles.variantSelect}
              value={selectedVariant?.id ?? ''}
              onChange={(e) => {
                const v = availableVariants.find((av) => av.id === e.target.value) ?? null;
                setSelectedVariant(v);
              }}
              aria-label="Select variant"
            >
              {availableVariants.map((v) => (
                <option key={v.id} value={v.id}>{v.label} — {formatPrice(v.price)}</option>
              ))}
            </select>
          )}
        </div>

        {/* Actions */}
        <div className={styles.productCard__actions}>
          <button
            type="button"
            className={styles.viewDetailsBtn}
            onClick={() => setDetailOpen(true)}
            aria-label={`View details for ${product.name}`}
          >
            <FontAwesomeIcon icon={faEye} />
            <span>Details</span>
          </button>
          <button
            type="button"
            className={styles.quickAddBtn}
            onClick={() => handleAddToCart()}
            disabled={!selectedVariant || soldOut}
            aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
          >
            {soldOut ? <span>Sold Out</span> : <><FontAwesomeIcon icon={faPlus} /><span>Add</span></>}
          </button>
        </div>
      </div>

      {detailOpen && typeof document !== 'undefined' &&
        createPortal(
          <ProductDetailPage
            product={product}
            images={images}
            campaigns={campaigns}
            availableVariants={availableVariants}
            effectivePrice={effectivePrice}
            discounted={discounted}
            soldOut={soldOut}
            isLimited={isLimited}
            onAddToCart={(variant, qty) => { handleAddToCart(variant, qty); setDetailOpen(false); }}
            onClose={() => setDetailOpen(false)}
          />,
          document.body,
        )
      }
    </>
  );
};
