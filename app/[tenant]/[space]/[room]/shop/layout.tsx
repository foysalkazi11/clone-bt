import React from 'react';
import { CartProvider } from 'context/Cart.context';

interface ShopLayoutProps {
  children: React.ReactNode;
}

const ShopLayout = ({ children }: ShopLayoutProps): React.ReactElement => (
  <CartProvider>{children}</CartProvider>
);

export default ShopLayout;
