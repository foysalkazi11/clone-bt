import React, { ReactNode } from "react";
import { CartProvider } from "context/Cart.context";

interface EventLayoutProps {
  children: ReactNode;
}

const EventLayout = ({ children }: EventLayoutProps): React.ReactElement => {
  return (
    <CartProvider>
      <main>{children}</main>
    </CartProvider>
  );
};

export default EventLayout;
