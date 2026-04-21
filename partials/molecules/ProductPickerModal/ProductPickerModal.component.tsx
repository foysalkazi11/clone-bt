'use client';
import React, { useState } from 'react';
import type { Product } from 'types/product.types';
import styles from './ProductPickerModal.module.scss';

interface ProductPickerModalProps {
  products: Product[];
  initialSelectedIds?: string[];
  onConfirm: (selectedIds: string[]) => void;
  onClose: () => void;
  title?: string;
}

export const ProductPickerModal = ({
  products,
  initialSelectedIds = [],
  onConfirm,
  onClose,
  title = 'Add Products',
}: ProductPickerModalProps): React.ReactElement => {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set(initialSelectedIds));

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string): void => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const addedCount = [...selected].filter(id => !initialSelectedIds.includes(id)).length;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={title}>
      <div className={styles.modal}>
        <div className={styles.modal__header}>
          <h3 className={styles.modal__title}>{title}</h3>
          <button type="button" className={styles.modal__close} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className={styles.modal__search}>
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
            aria-label="Search products"
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
          />
        </div>

        <div className={styles.modal__list}>
          {filtered.length === 0 ? (
            <p className={styles.empty}>
              {search ? 'No products match your search.' : 'No products available to add.'}
            </p>
          ) : (
            filtered.map(product => {
              const isSelected = selected.has(product._id);
              return (
                <button
                  key={product._id}
                  type="button"
                  className={`${styles.productCard}${isSelected ? ` ${styles['productCard--selected']}` : ''}`}
                  onClick={() => toggle(product._id)}
                  aria-pressed={isSelected}
                >
                  {product.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.images[0]} alt="" className={styles.productCard__thumb} />
                  ) : (
                    <div className={styles.productCard__thumbPlaceholder} />
                  )}

                  <div className={styles.productCard__info}>
                    <div className={styles.productCard__name}>{product.name}</div>
                    <div className={styles.productCard__meta}>
                      {formatPrice(product.basePrice)}
                      {' · '}
                      <span className={styles.badge}>{product.fulfillmentType}</span>
                    </div>
                  </div>

                  <div
                    className={`${styles.productCard__check}${isSelected ? ` ${styles['productCard__check--selected']}` : ''}`}
                    aria-hidden="true"
                  >
                    {isSelected ? '✓' : ''}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className={styles.modal__footer}>
          <button type="button" className={styles.btnOutline} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={() => onConfirm([...selected])}
            disabled={selected.size === 0}
          >
            {addedCount > 0
              ? `Add ${addedCount} product${addedCount !== 1 ? 's' : ''}`
              : selected.size > 0
              ? 'Confirm selection'
              : 'Select products'}
          </button>
        </div>
      </div>
    </div>
  );
};
