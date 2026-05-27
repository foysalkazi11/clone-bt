'use client';
import React, { useState, useCallback } from 'react';
import { useHubProducts, useAssignProductToSpaces, useSetProductSpaceVisibility } from 'hooks/api/useShop';
import { useTenant } from 'context/Tenant.context';
import { useSpace } from 'context/Space.context';
import { ProductPickerModal } from 'partials/molecules/ProductPickerModal/ProductPickerModal.component';
import type { Product } from 'types/product.types';
import styles from '../shop.module.scss';

const EyeIcon = ({ open }: { open: boolean }): React.ReactElement => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

export const SpaceProductAssign = (): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { space } = useSpace();
  const spaceId = space._id;

  const { products, loading, error, refetch } = useHubProducts(tenantId, 'ACTIVE');
  const { assignProductToSpaces, loading: assigning } = useAssignProductToSpaces();
  const { setProductSpaceVisibility } = useSetProductSpaceVisibility();

  const [search, setSearch] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  // Optimistic visibility override: undefined = use spaceAssignments value, explicit bool = local override
  const [localVisibility, setLocalVisibility] = useState<Record<string, boolean>>({});

  const assignedProducts = products.filter(p => p.assignedSpaces.includes(spaceId));
  const unassignedProducts = products.filter(p => !p.assignedSpaces.includes(spaceId));

  const isVisible = (product: { _id: string; spaceAssignments?: Array<{ spaceId: string; isVisible: boolean }> }): boolean => {
    if (localVisibility[product._id] !== undefined) return localVisibility[product._id];
    return product.spaceAssignments?.find(a => a.spaceId === spaceId)?.isVisible ?? true;
  };

  const filteredAssigned = assignedProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const handleToggleVisibility = (product: Product): void => {
    const next = !isVisible(product);
    setLocalVisibility(prev => ({ ...prev, [product._id]: next }));
    void setProductSpaceVisibility(product._id, spaceId, next);
  };

  const handleRemove = useCallback(async (product: Product): Promise<void> => {
    setTogglingId(product._id);
    try {
      const next = product.assignedSpaces.filter(id => id !== spaceId);
      await assignProductToSpaces(product._id, next);
      refetch();
    } finally {
      setTogglingId(null);
    }
  }, [spaceId, assignProductToSpaces, refetch]);

  const handlePickerConfirm = useCallback(async (selectedIds: string[]): Promise<void> => {
    setShowPicker(false);
    const toAdd = selectedIds.filter(id => {
      const p = products.find(pr => pr._id === id);
      return p && !p.assignedSpaces.includes(spaceId);
    });
    await Promise.all(
      toAdd.map(productId => {
        const product = products.find(p => p._id === productId)!;
        return assignProductToSpaces(productId, [...product.assignedSpaces, spaceId]);
      })
    );
    refetch();
  }, [products, spaceId, assignProductToSpaces, refetch]);

  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search assigned products…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search assigned products"
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <span className={styles.assignedCount}>
            {assignedProducts.length} assigned
          </span>
          <button
            type="button"
            className={styles.btnAddProducts}
            onClick={() => setShowPicker(true)}
            disabled={unassignedProducts.length === 0 || loading}
          >
            + Add Products
          </button>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading hub catalog…</div>
      ) : assignedProducts.length === 0 ? (
        <div className={styles.empty}>
          No products assigned to this space yet.{' '}
          {unassignedProducts.length > 0 && (
            <button type="button" className={styles.linkBtn} onClick={() => setShowPicker(true)}>
              Add from hub catalog
            </button>
          )}
        </div>
      ) : filteredAssigned.length === 0 ? (
        <div className={styles.empty}>No products match your search.</div>
      ) : (
        <div className={styles.productList}>
          {filteredAssigned.map(product => {
            const visible = isVisible(product);
            const busy = togglingId === product._id || assigning;
            return (
              <div
                key={product._id}
                className={`${styles.productRow}${!visible ? ` ${styles['productRow--hidden']}` : ''}`}
              >
                {product.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.images[0]} alt="" className={styles.productRow__thumb} />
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

                <div className={styles.productRow__actions}>
                  <button
                    type="button"
                    className={`${styles.eyeBtn}${visible ? ` ${styles['eyeBtn--on']}` : ''}`}
                    onClick={() => handleToggleVisibility(product)}
                    aria-label={visible ? `Hide ${product.name} from space shop` : `Show ${product.name} in space shop`}
                    title={visible ? 'Visible — click to hide' : 'Hidden — click to show'}
                  >
                    <EyeIcon open={visible} />
                  </button>

                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => handleRemove(product)}
                    disabled={busy}
                    aria-label={`Remove ${product.name} from this space`}
                    title="Remove from space"
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showPicker && (
        <ProductPickerModal
          products={unassignedProducts}
          onConfirm={handlePickerConfirm}
          onClose={() => setShowPicker(false)}
          title="Add Products to Space Shop"
        />
      )}
    </div>
  );
};
