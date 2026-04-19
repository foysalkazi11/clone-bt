'use client';
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import type { Product, ProductVariant, ShopCampaign } from 'types/product.types';
import { useCart } from 'hooks/api/useCart';
import { getEffectivePrice, hasDiscount } from 'utils/shop/applyDiscounts';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faPlus, faXmark, faChevronLeft, faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import styles from '../shop.module.scss';

interface ProductCardProps {
  product: Product;
  campaigns: ShopCampaign[];
}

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

function renderText(html: string, clamp?: boolean): React.ReactElement {
  const text = stripHtml(html);
  const lines = text.split('\n');
  return (
    <p className={clamp ? styles.productCard__desc : styles.productCard__descFull}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}{i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </p>
  );
}

// ── Product Detail Drawer ─────────────────────────────────────────────────────

interface ProductDetailProps {
  product: Product;
  images: string[];
  availableVariants: ProductVariant[];
  effectivePrice: number;
  discounted: boolean;
  soldOut: boolean;
  formatPrice: (cents: number) => string;
  onAddToCart: (variant: ProductVariant) => void;
  onClose: () => void;
}

const ProductDetailDrawer = ({
  product,
  images,
  availableVariants,
  effectivePrice,
  discounted,
  soldOut,
  formatPrice,
  onAddToCart,
  onClose,
}: ProductDetailProps): React.ReactElement => {
  const [imageIndex, setImageIndex] = useState(0);
  const [variant, setVariant] = useState<ProductVariant | null>(availableVariants[0] ?? null);

  const prev = (): void => setImageIndex((i) => (i - 1 + images.length) % images.length);
  const next = (): void => setImageIndex((i) => (i + 1) % images.length);

  return (
    <div className={styles.drawerBackdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className={styles.drawerPanel} onClick={(e) => e.stopPropagation()}>
        <button type="button" className={styles.drawerClose} onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faXmark} />
        </button>

        {/* Images */}
        {images.length > 0 && (
          <div className={styles.drawerImageWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[imageIndex]} alt={product.name} className={styles.drawerImage} />
            {images.length > 1 && (
              <>
                <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--prev']}`} onClick={prev} aria-label="Previous image">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button type="button" className={`${styles.productCard__arrow} ${styles['productCard__arrow--next']}`} onClick={next} aria-label="Next image">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
                <div className={styles.drawerDots}>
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
              </>
            )}
          </div>
        )}

        {/* Content */}
        <div className={styles.drawerContent}>
          <h2 className={styles.drawerTitle}>{product.name}</h2>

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

          {product.description && renderText(product.description)}

          {availableVariants.length > 1 && (
            <select
              className={styles.variantSelect}
              value={variant?.id ?? ''}
              onChange={(e) => {
                const v = availableVariants.find((av) => av.id === e.target.value) ?? null;
                setVariant(v);
              }}
              aria-label="Select variant"
            >
              {availableVariants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label} — {formatPrice(v.price)}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            className={styles.drawerAddToCartBtn}
            disabled={!variant || soldOut}
            onClick={() => { if (variant) onAddToCart(variant); }}
            aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
          >
            {soldOut ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── ProductCard ───────────────────────────────────────────────────────────────

export const ProductCard = ({ product, campaigns }: ProductCardProps): React.ReactElement => {
  const { addItem } = useCart();
  const availableVariants = (product.variants ?? []).filter((v) => v.isAvailable !== false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(availableVariants[0] ?? null);
  const [imageIndex, setImageIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);

  const effectivePrice = getEffectivePrice(product, campaigns);
  const discounted = hasDiscount(product, campaigns);
  const soldOut = availableVariants.length === 0;
  const isLimited = product.totalInventory !== undefined && product.totalInventory <= 10;
  const images = product.images?.length ? product.images : [];

  const activeCampaign = campaigns
    .filter((c) => c.isActive && c.productIds.includes(product._id))
    .find((c) => c.discounts.length > 0);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const handleAddToCart = (variant: ProductVariant | null = selectedVariant): void => {
    if (!variant) return;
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
      quantity: 1,
      image: images[0],
    });
  };

  const prevImage = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setImageIndex((i) => (i - 1 + images.length) % images.length);
  };
  const nextImage = (e: React.MouseEvent): void => {
    e.stopPropagation();
    setImageIndex((i) => (i + 1) % images.length);
  };

  return (
    <>
      <div className={styles.productCard}>
        {/* Image wrap — badges + carousel + overlay */}
        <div className={styles.productCard__imageWrap}>
          {(soldOut || discounted || isLimited) && (
            <div className={styles.productCard__badges}>
              {soldOut && (
                <span className={`${styles.productCard__badge} ${styles['productCard__badge--soldOut']}`}>
                  Sold Out
                </span>
              )}
              {!soldOut && discounted && (
                <span className={`${styles.productCard__badge} ${styles['productCard__badge--sale']}`}>
                  Sale
                </span>
              )}
              {!soldOut && isLimited && (
                <span className={`${styles.productCard__badge} ${styles['productCard__badge--limited']}`}>
                  Limited
                </span>
              )}
            </div>
          )}

          <div className={styles.productCard__image}>
            {images.length > 0 ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={images[imageIndex]} alt={product.name} />
            ) : (
              <div className={styles.productCard__imagePlaceholder} aria-hidden="true" />
            )}

            {/* Carousel arrows */}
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

            {/* Hover overlay */}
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

          {/* Dot indicators */}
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
          {product.description && renderText(product.description, true)}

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

          {availableVariants.length > 1 && (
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
                <option key={v.id} value={v.id}>
                  {v.label} — {formatPrice(v.price)}
                </option>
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
            {soldOut ? (
              <span>Sold Out</span>
            ) : (
              <>
                <FontAwesomeIcon icon={faPlus} />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Detail drawer — rendered outside card via portal */}
      {detailOpen && typeof document !== 'undefined' &&
        createPortal(
          <ProductDetailDrawer
            product={product}
            images={images}
            availableVariants={availableVariants}
            effectivePrice={effectivePrice}
            discounted={discounted}
            soldOut={soldOut}
            formatPrice={formatPrice}
            onAddToCart={(variant) => { handleAddToCart(variant); setDetailOpen(false); }}
            onClose={() => setDetailOpen(false)}
          />,
          document.body,
        )
      }
    </>
  );
};
