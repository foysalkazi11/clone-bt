import React from 'react';
import { CartProvider } from 'context/Cart.context';
import { FitProvider } from 'context/Fit.context';

interface TenantShopLayoutProps {
  children: React.ReactNode;
}

const TenantShopLayout = ({ children }: TenantShopLayoutProps): React.ReactElement => (
  <FitProvider>
    <CartProvider>{children}</CartProvider>
  </FitProvider>
);

export default TenantShopLayout;
