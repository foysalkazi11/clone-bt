'use client';
import React, { useState, useCallback } from 'react';
import { useHubProducts, useAssignProductToSpaces } from 'hooks/api/useShop';
import { useTenant } from 'context/Tenant.context';
import { useSpace } from 'context/Space.context';
import type { Product } from 'types/product.types';
import styles from '../shop.module.scss';

export const SpaceProductAssign = (): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { space } = useSpace();
  const spaceId = space._id;

  const { products, loading, error, refetch } = useHubProducts(tenantId, 'ACTIVE');
  const { assignProductToSpaces, loading: assigning } = useAssignProductToSpaces();
  const [search, setSearch] = useState('');
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const isAssigned = (product: Product): boolean =>
    product.assignedSpaces.includes(spaceId);

  const handleToggle = useCallback(
    async (product: Product): Promise<void> => {
      setTogglingId(product._id);
      try {
        const current = product.assignedSpaces;
        const next = isAssigned(product)
          ? current.filter((id) => id !== spaceId)
          : [...current, spaceId];
        await assignProductToSpaces(product._id, next);
        refetch();
      } finally {
        setTogglingId(null);
      }
    },
    [spaceId, assignProductToSpaces, refetch],
  );

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const assignedCount = products.filter(isAssigned).length;

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search products…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search hub products"
        />
        <span className={styles.assignedCount}>
          {assignedCount} of {products.length} assigned to this space
        </span>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading hub catalog…</div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>
          {search ? 'No products match your search.' : 'No active products in hub catalog yet.'}
        </div>
      ) : (
        <div className={styles.productList}>
          {filtered.map((product) => {
            const assigned = isAssigned(product);
            const busy = togglingId === product._id || assigning;
            return (
              <div
                key={product._id}
                className={`${styles.productRow}${assigned ? ` ${styles['productRow--assigned']}` : ''}`}
              >
                {product.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.images[0]}
                    alt=""
                    className={styles.productRow__thumb}
                  />
                ) : (
                  <div className={styles.productRow__thumbPlaceholder} />
                )}

                <div className={styles.productRow__info}>
                  <div className={styles.productRow__name}>{product.name}</div>
                  <div className={styles.productRow__meta}>
                    {formatPrice(product.basePrice)}
                    {' · '}
                    <span className={styles.badge}>{product.fulfillmentType}</span>
                    {' · '}
                    {product.variants.length} variant{product.variants.length !== 1 ? 's' : ''}
                  </div>
                </div>

                <button
                  type="button"
                  className={`${styles.productRow__toggle}${assigned ? ` ${styles['productRow__toggle--active']}` : ''}`}
                  onClick={() => handleToggle(product)}
                  disabled={busy}
                  aria-label={assigned ? `Remove ${product.name} from this space` : `Add ${product.name} to this space`}
                  title={assigned ? 'Remove from space' : 'Add to space'}
                >
                  {assigned ? '✓' : '+'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
