# Shop Storefront — Frontend Implementation Handoff

> **Status: IMPLEMENTED** — 2026-04-02
> All 9 files built on `feature/shop-extension`. See corrections below before reviewing.
>
> **Files created (7 new):**
> - `utils/shop/applyDiscounts.ts`
> - `app/[tenant]/[space]/[room]/shop/layout.tsx`
> - `app/[tenant]/[space]/[room]/shop/page.tsx`
> - `partials/pages/shop/ShopStorefront.component.tsx`
> - `partials/pages/shop/shop.module.scss`
> - `partials/pages/shop/partials/ProductGrid.component.tsx`
> - `partials/pages/shop/partials/ProductCard.component.tsx`
> - `partials/pages/shop/partials/CartDrawer.component.tsx`
>
> **Files edited (2 existing):**
> - `routes/index.ts` — added `shop: "shop"` to `library`
> - `data/menu.ts` — added Shop to `LIBRARY_MENU` (after Blogs) and `EVENT_LIBRARY_MENU` Core (after Shelves)
>
> **Spec corrections applied (read source before reviewing):**
> - `useCart()` exposes `addItem/removeItem/updateQuantity` — no `dispatch`. All dispatch calls converted.
> - `CartItem` fields are `name` (not `productName`) and `price` (not `unitPrice`). No composite `id` field — identity is `productId + variantId`.
> - `BigTopaCheckout` is a default export and requires `isOpen: boolean` prop — added.
> - Inline styles in spec's "hide" gate replaced with `.shopGated` SCSS class (inline styles banned).

---

**Branch:** `feature/shop-extension`
**Depends on:** All Phase 1–3 shop files already merged (types, hooks, GraphQL, admin UI, checkout modal)
**Backend:** Tracks 1+2 live. Storefront reads from the same GraphQL ops used by admin.

---

## What This Builds

The member-facing shop: a room route where members browse products, add to cart, and check out. The admin UI (settings/shop) manages inventory; this is where members buy.

---

## Architecture Constraints — Read Before Writing Anything

1. **Do NOT touch `useEventCheckout.ts`** — sibling file, completely separate flow.
2. **Do NOT mount `CartProvider` globally** — it must only wrap the shop route. Cart is ephemeral and space-scoped.
3. **Do NOT duplicate `BigTopaCheckout`** — the modal already exists at `partials/organism/BigTopaCheckout/BigTopaCheckout.component.tsx`. Import and use it.
4. **Do NOT create new GraphQL operations** — all needed ops are in `graphql/shop.graphql.ts`.
5. **Inline styles are banned** — use SCSS modules (`.module.scss`) only.
6. **TypeScript strict mode** — zero `any`, explicit return types on all exported functions.
7. **FitContext gates** — every section must handle `'show' | 'lock' | 'hide'`. For MVP `getFeatureAccess` always returns `'show'` — still wire the check.

---

## Existing Files the Agent WILL Use (do not recreate)

| File | What it provides |
|------|-----------------|
| `types/product.types.ts` | `Product`, `ProductVariant`, `ShopCampaign`, `CampaignDiscount` |
| `types/order.types.ts` | `Order`, `OrderItem` |
| `context/Cart.context.tsx` | `CartProvider`, `useCartContext` |
| `hooks/api/useCart.ts` | `useCart` (thin re-export of `useCartContext`) |
| `hooks/api/useShop.ts` | `useSpaceProducts(spaceId)`, `useSpaceCampaigns(spaceId)` |
| `hooks/api/useShopCheckout.ts` | `useShopCheckout()` → `{ initiateCheckout, confirmOrder, loading, error }` |
| `context/Fit.context.tsx` | `useFitContext()` → `{ getFeatureAccess, shopEnabled }` |
| `constants/featureKeys.ts` | `FEATURE_KEYS.MOD_SHOP` |
| `partials/organism/BigTopaCheckout/BigTopaCheckout.component.tsx` | Checkout modal — import as-is |
| `routes/index.ts` | Route constants |

---

## Files to Create

### 1. `routes/index.ts` — add `shop` to `routes.library`

**Current `library` block (lines 16–30):**
```typescript
library: {
  stream: "stream",
  shelves: "shelves",
  meetups: "meetups",
  rooms: "rooms",
  participants: "participants",
  saved: "saved",
  mentions: "mentions",
  messages: "messages",
  apps: "apps",
  contents: "contents",
  blogs: "toolbox/posts",
  tasks: "toolbox/tasks",
  canvas: "toolbox/canvas",
},
```

**Add one line:**
```typescript
  shop: "shop",
```

---

### 2. `data/menu.ts` — add Shop to `LIBRARY_MENU`

`LIBRARY_MENU` is the main room sidemenu used across space types (line ~142). Add after Blogs:

```typescript
{
  link: routes.library.shop,
  title: "Shop",
  icon: faBagShoppingLight,
  iconSolid: faBagShopping,
},
```

Both icons (`faBagShoppingLight` from `@fortawesome/pro-light-svg-icons`, `faBagShopping` from `@fortawesome/pro-solid-svg-icons`) are **already imported** at lines 33 and 61. Do not re-import.

Also add to `EVENT_LIBRARY_MENU` under the "Core" section items array (after Shelves, ~line 502):
```typescript
{
  link: routes.library.shop,
  title: "Shop",
  icon: faBagShoppingLight,
  iconSolid: faBagShopping,
},
```

---

### 3. `app/[tenant]/[space]/[room]/shop/layout.tsx`

**Purpose:** Mounts `CartProvider` at the shop boundary. This is the correct placement — cart state is scoped to the shop experience.

```typescript
import React from "react";
import { CartProvider } from "context/Cart.context";

interface ShopLayoutProps {
  children: React.ReactNode;
}

const ShopLayout = ({ children }: ShopLayoutProps): React.ReactElement => (
  <CartProvider>{children}</CartProvider>
);

export default ShopLayout;
```

---

### 4. `app/[tenant]/[space]/[room]/shop/page.tsx`

**Purpose:** Entry point. Reads FitContext gate, renders `ShopStorefront`.

```typescript
"use client";
import React from "react";
import { useFitContext } from "context/Fit.context";
import { FEATURE_KEYS } from "constants/featureKeys";
import { ShopStorefront } from "partials/pages/shop/ShopStorefront.component";
import { useParams } from "next/navigation";

const ShopPage = (): React.ReactElement => {
  const { getFeatureAccess, shopEnabled } = useFitContext();
  const params = useParams() as Params;

  if (getFeatureAccess(FEATURE_KEYS.MOD_SHOP) === "hide") {
    return (
      <div style={{ padding: 32, textAlign: "center", color: "#6b7280" }}>
        Shop is not available on your current plan.
      </div>
    );
  }

  return <ShopStorefront params={params} />;
};

export default ShopPage;
```

---

### 5. `utils/shop/applyDiscounts.ts`

**Purpose:** Pure utility — given a product + active campaigns, returns effective price in cents. No React, no hooks.

```typescript
import type { Product, ShopCampaign } from "types/product.types";

/**
 * Returns the effective price in cents for a product after applying
 * any active campaign discounts. Applies the most favorable discount.
 */
export const getEffectivePrice = (
  product: Product,
  campaigns: ShopCampaign[],
): number => {
  const activeCampaigns = campaigns.filter((c) => c.isActive);
  let bestPrice = product.basePrice;

  for (const campaign of activeCampaigns) {
    if (!campaign.productIds.includes(product._id)) continue;

    for (const discount of campaign.discounts) {
      if (discount.scope === "product" && discount.productId !== product._id) continue;

      const discounted =
        discount.type === "percent"
          ? Math.round(product.basePrice * (1 - discount.value / 100))
          : product.basePrice - discount.value; // value already in cents

      if (discounted < bestPrice) bestPrice = discounted;
    }
  }

  return Math.max(0, bestPrice);
};

/**
 * Returns true if this product has any active discount from these campaigns.
 */
export const hasDiscount = (product: Product, campaigns: ShopCampaign[]): boolean =>
  getEffectivePrice(product, campaigns) < product.basePrice;
```

---

### 6. `partials/pages/shop/ShopStorefront.component.tsx`

**Purpose:** Main storefront container. Fetches products + campaigns, manages checkout modal state.

```typescript
"use client";
import React, { useState } from "react";
import { useSpace } from "context/Space.context";
import { useSpaceProducts, useSpaceCampaigns } from "hooks/api/useShop";
import { useCart } from "hooks/api/useCart";
import { ProductGrid } from "./partials/ProductGrid.component";
import { CartDrawer } from "./partials/CartDrawer.component";
import { BigTopaCheckout } from "partials/organism/BigTopaCheckout/BigTopaCheckout.component";
import styles from "./shop.module.scss";

interface ShopStorefrontProps {
  params: Params;
}

export const ShopStorefront = ({ params }: ShopStorefrontProps): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { products, loading: loadingProducts, error: productsError } = useSpaceProducts(spaceId);
  const { campaigns, loading: loadingCampaigns } = useSpaceCampaigns(spaceId);
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const loading = loadingProducts || loadingCampaigns;

  return (
    <div className={styles.storefront}>
      <div className={styles.storefront__header}>
        <h1 className={styles.storefront__title}>Shop</h1>
        <button
          type="button"
          className={styles.cartBtn}
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart (${itemCount} items)`}
        >
          🛍 Cart {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
        </button>
      </div>

      {productsError && <div className={styles.error}>{productsError}</div>}

      {loading ? (
        <div className={styles.loading}>Loading products…</div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>No products available yet.</div>
      ) : (
        <ProductGrid products={products} campaigns={campaigns} />
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {checkoutOpen && (
        <BigTopaCheckout
          onClose={() => setCheckoutOpen(false)}
          onSuccess={(orderId) => {
            setCheckoutOpen(false);
            // Order confirmation is shown inside BigTopaCheckout before close
          }}
        />
      )}
    </div>
  );
};
```

**Note on `BigTopaCheckout` props:** Look at the existing component signature in `partials/organism/BigTopaCheckout/BigTopaCheckout.component.tsx` and match it exactly. It accepts `onClose: () => void` and `onSuccess: (orderId: string) => void`.

---

### 7. `partials/pages/shop/partials/ProductGrid.component.tsx`

```typescript
"use client";
import React from "react";
import type { Product, ShopCampaign } from "types/product.types";
import { ProductCard } from "./ProductCard.component";
import styles from "../shop.module.scss";

interface ProductGridProps {
  products: Product[];
  campaigns: ShopCampaign[];
}

export const ProductGrid = ({ products, campaigns }: ProductGridProps): React.ReactElement => (
  <div className={styles.productGrid}>
    {products.map((product) => (
      <ProductCard key={product._id} product={product} campaigns={campaigns} />
    ))}
  </div>
);
```

---

### 8. `partials/pages/shop/partials/ProductCard.component.tsx`

**Purpose:** Displays a product with its effective price (after discounts), variant selector, quantity, and add-to-cart.

```typescript
"use client";
import React, { useState } from "react";
import type { Product, ProductVariant, ShopCampaign } from "types/product.types";
import { useCart } from "hooks/api/useCart";
import { getEffectivePrice, hasDiscount } from "utils/shop/applyDiscounts";
import styles from "../shop.module.scss";

interface ProductCardProps {
  product: Product;
  campaigns: ShopCampaign[];
}

export const ProductCard = ({ product, campaigns }: ProductCardProps): React.ReactElement => {
  const { dispatch } = useCart();
  const availableVariants = product.variants.filter((v) => v.isAvailable);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    availableVariants[0] ?? null,
  );

  const effectivePrice = getEffectivePrice(product, campaigns);
  const discounted = hasDiscount(product, campaigns);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleAddToCart = (): void => {
    if (!selectedVariant) return;
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: `${product._id}:${selectedVariant.id}`,
        productId: product._id,
        variantId: selectedVariant.id,
        productName: product.name,
        variantLabel: selectedVariant.label,
        fulfillmentType: product.fulfillmentType,
        unitPrice: effectivePrice,
        quantity: 1,
      },
    });
  };

  return (
    <div className={styles.productCard}>
      <div className={styles.productCard__body}>
        <h3 className={styles.productCard__name}>{product.name}</h3>
        {product.description && (
          <p className={styles.productCard__desc}>{product.description}</p>
        )}

        <div className={styles.productCard__price}>
          {discounted ? (
            <>
              <span className={styles.productCard__originalPrice}>
                {formatPrice(product.basePrice)}
              </span>
              <span className={styles.productCard__salePrice}>
                {formatPrice(effectivePrice)}
              </span>
            </>
          ) : (
            <span>{formatPrice(effectivePrice)}</span>
          )}
        </div>

        {availableVariants.length > 1 && (
          <select
            className={styles.variantSelect}
            value={selectedVariant?.id ?? ""}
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

      <button
        type="button"
        className={styles.addToCartBtn}
        onClick={handleAddToCart}
        disabled={!selectedVariant}
        aria-label={`Add ${product.name} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
};
```

**Important:** The `dispatch` payload shape must match the `CartAction` type in `context/Cart.context.tsx`. Read that file before writing — specifically the `ADD_ITEM` action payload interface.

---

### 9. `partials/pages/shop/partials/CartDrawer.component.tsx`

**Purpose:** Slide-out panel showing cart contents. Uses `useCart` for items + totals.

```typescript
"use client";
import React from "react";
import { useCart } from "hooks/api/useCart";
import styles from "../shop.module.scss";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer = ({ open, onClose, onCheckout }: CartDrawerProps): React.ReactElement | null => {
  const { items, total, itemCount, dispatch } = useCart();

  if (!open) return null;

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <>
      {/* Backdrop */}
      <div
        className={styles.drawerBackdrop}
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      <aside className={styles.drawer} aria-label="Shopping cart">
        <div className={styles.drawer__header}>
          <h2 className={styles.drawer__title}>Cart ({itemCount})</h2>
          <button
            type="button"
            className={styles.drawer__close}
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className={styles.drawer__body}>
          {items.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.cartItem__info}>
                  <span className={styles.cartItem__name}>{item.productName}</span>
                  {item.variantLabel && (
                    <span className={styles.cartItem__variant}>{item.variantLabel}</span>
                  )}
                </div>
                <div className={styles.cartItem__controls}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() =>
                      dispatch({
                        type: item.quantity > 1 ? "UPDATE_QUANTITY" : "REMOVE_ITEM",
                        payload: item.quantity > 1
                          ? { id: item.id, quantity: item.quantity - 1 }
                          : { id: item.id },
                      })
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      dispatch({
                        type: "UPDATE_QUANTITY",
                        payload: { id: item.id, quantity: item.quantity + 1 },
                      })
                    }
                  >
                    +
                  </button>
                </div>
                <span className={styles.cartItem__subtotal}>
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
                <button
                  type="button"
                  className={styles.cartItem__remove}
                  aria-label={`Remove ${item.productName}`}
                  onClick={() => dispatch({ type: "REMOVE_ITEM", payload: { id: item.id } })}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.drawer__footer}>
            <div className={styles.drawer__total}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button
              type="button"
              className={styles.checkoutBtn}
              onClick={onCheckout}
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
```

**Important:** Read `context/Cart.context.tsx` for the exact `CartItem` shape and `CartAction` union. The `dispatch` calls above show the intended action types — verify they match the actual reducer before writing.

---

### 10. `partials/pages/shop/shop.module.scss`

Create a scoped SCSS module for all storefront components. Reference `_variables.scss` for CSS custom properties. All classes below must be defined:

**Classes needed:**

```
storefront, storefront__header, storefront__title
cartBtn, cartBadge
productGrid
productCard, productCard__body, productCard__name, productCard__desc
productCard__price, productCard__originalPrice, productCard__salePrice
variantSelect
addToCartBtn
drawerBackdrop, drawer, drawer__header, drawer__title, drawer__close
drawer__body, drawer__footer, drawer__total
cartItem, cartItem__info, cartItem__name, cartItem__variant
cartItem__controls, cartItem__subtotal, cartItem__remove
checkoutBtn
loading, empty, error
```

**Design tokens to use** (from `styles/_variables.scss`):
- `--color-primary: #fe5d1f` — CTA buttons (Add to Cart, Checkout)
- `--background-light: white`, `--background: #f8f8f8`, `--background-dark: #e4e4e7`
- `--foreground-dark: #3f3f46`, `--foreground: #52525b`, `--foreground-light: #71717a`
- `--border: #d4d4d8`

**Layout targets:**
- `productGrid`: CSS grid, `repeat(auto-fill, minmax(220px, 1fr))`, gap 1rem
- `productCard`: white card, border-radius 0.5rem, border 1px solid `--border`, flex column, padding 1rem
- `drawer`: fixed right-side panel, width 22rem, full height, white bg, z-index 9999; slides from right
- `drawerBackdrop`: fixed full-screen overlay, rgba(0,0,0,0.3), z-index 9998
- `addToCartBtn` / `checkoutBtn`: full-width, `--color-primary` bg, white text, bold

---

## File Tree (complete)

```
routes/index.ts                                         ← add library.shop
data/menu.ts                                            ← add Shop to LIBRARY_MENU + EVENT_LIBRARY_MENU
app/[tenant]/[space]/[room]/shop/
  layout.tsx                                            ← CartProvider mount
  page.tsx                                              ← FitContext gate → ShopStorefront
utils/shop/
  applyDiscounts.ts                                     ← pure discount utility
partials/pages/shop/
  ShopStorefront.component.tsx                          ← container
  shop.module.scss                                      ← scoped styles
  partials/
    ProductGrid.component.tsx
    ProductCard.component.tsx
    CartDrawer.component.tsx
```

Total: **9 files** (2 edits to existing, 7 new)

---

## Implementation Order

1. `utils/shop/applyDiscounts.ts` — no dependencies
2. `routes/index.ts` — add `library.shop`
3. `data/menu.ts` — add nav entries
4. `app/.../shop/layout.tsx` — CartProvider
5. `partials/pages/shop/shop.module.scss` — styles first so components compile clean
6. `partials/pages/shop/partials/ProductCard.component.tsx`
7. `partials/pages/shop/partials/ProductGrid.component.tsx`
8. `partials/pages/shop/partials/CartDrawer.component.tsx`
9. `partials/pages/shop/ShopStorefront.component.tsx`
10. `app/.../shop/page.tsx` — last (depends on ShopStorefront)

---

## Key Decisions / Traps to Avoid

| Risk | Decision |
|------|----------|
| Cart state lost on nav away | Correct — cart is intentionally ephemeral and shop-scoped. `CartProvider` in layout.tsx re-mounts on route leave. This is by design. |
| Mixed cart (tickets + products) | Not MVP. `BigTopaCheckout` receives cart items from `useCart`. Ticket checkout uses `useEventCheckout` — separate, do not merge. |
| Discount stacking | `applyDiscounts.getEffectivePrice` applies most favorable single discount (no stacking). Phase 2 decision. |
| CartProvider placement | Layout.tsx, NOT room layout, NOT globally. Scope it to the shop route only. |
| `useSpaceCampaigns` filtering | Hook returns all campaigns for the space. Filter by `campaign.isActive` inside `applyDiscounts.ts` — already done in the spec above. |
| `BigTopaCheckout` items source | The modal reads from `useCartContext` directly — do NOT pass items as props. Just open the modal. |
