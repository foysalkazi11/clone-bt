'use client';
import React, { createContext, useContext, useReducer } from 'react';
import type { ProductFulfillmentType } from 'types/product.types';

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;             // cents — effective (discounted) price, for display
  basePrice: number;         // cents — base price, sent to server as unitPrice
  campaignId?: string;       // campaign that applied the discount, if any
  fulfillmentType: ProductFulfillmentType;
  pickupAvailable?: boolean;  // SELF only — buyer can choose pickup vs ship
  shippingRate?: number;      // SELF only — flat shipping cost in cents
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; variantId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; variantId: string; qty: number } }
  | { type: 'CLEAR_CART' };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.findIndex(
        (i) => i.productId === action.payload.productId && i.variantId === action.payload.variantId,
      );
      if (existing >= 0) {
        const updated = [...state.items];
        updated[existing] = {
          ...updated[existing],
          quantity: updated[existing].quantity + action.payload.quantity,
        };
        return { items: updated };
      }
      return { items: [...state.items, action.payload] };
    }
    case 'REMOVE_ITEM':
      return {
        items: state.items.filter(
          (i) => !(i.productId === action.payload.productId && i.variantId === action.payload.variantId),
        ),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.qty <= 0) {
        return {
          items: state.items.filter(
            (i) => !(i.productId === action.payload.productId && i.variantId === action.payload.variantId),
          ),
        };
      }
      return {
        items: state.items.map((i) =>
          i.productId === action.payload.productId && i.variantId === action.payload.variantId
            ? { ...i, quantity: action.payload.qty }
            : i,
        ),
      };
    }
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, qty: number) => void;
  clearCart: () => void;
  // Derived — never stored as state
  total: number;             // cents
  requiresShipping: boolean; // true = at least one item must ship (no pickup option)
  hasPickupChoice: boolean;  // true = all shippable items allow pickup — show delivery choice step
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

/**
 * CartProvider — place at shop surface boundaries (space shop layout, event landing page).
 * Cart resets on page reload — intentional for MVP.
 */
export const CartProvider = ({ children }: React.PropsWithChildren): React.ReactElement => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem = (item: CartItem): void => dispatch({ type: 'ADD_ITEM', payload: item });

  const removeItem = (productId: string, variantId: string): void =>
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, variantId } });

  const updateQuantity = (productId: string, variantId: string, qty: number): void =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, variantId, qty } });

  const clearCart = (): void => dispatch({ type: 'CLEAR_CART' });

  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const shippableItems = state.items.filter(
    (i) => i.fulfillmentType === 'SELF' || i.fulfillmentType === 'PRINTIFY',
  );
  // requiresShipping: cart has physical items AND at least one cannot be picked up
  const requiresShipping =
    shippableItems.length > 0 &&
    shippableItems.some((i) => i.fulfillmentType === 'PRINTIFY' || !i.pickupAvailable);
  // hasPickupChoice: cart has physical items AND ALL of them allow pickup (no forced-ship items)
  const hasPickupChoice =
    shippableItems.length > 0 &&
    shippableItems.every((i) => i.fulfillmentType === 'SELF' && i.pickupAvailable === true);

  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items: state.items, addItem, removeItem, updateQuantity, clearCart, total, requiresShipping, hasPickupChoice, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within a CartProvider');
  return ctx;
};

export default CartProvider;
