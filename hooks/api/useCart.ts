'use client';
// Thin context consumer — re-exports CartContext value via hook.
// Place <CartProvider> at the shop surface boundary before using this hook.
// See context/Cart.context.tsx for CartProvider placement guidance.

export { useCartContext as useCart } from 'context/Cart.context';
export type { CartItem } from 'context/Cart.context';
