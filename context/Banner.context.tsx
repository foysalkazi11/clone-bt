import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import React, { createContext, useContext, useState } from "react";

type TBanner = {
  title: string;
  description: string;
  icon?: IconDefinition;
  variant: "success" | "error" | "warning";
  options?: {
    autoclose?: boolean;
    timeout?: number;
  };
  onAction?: () => void;
  onClose?: () => void;
};

interface IBannerContext {
  addBanner: (banner: TBanner) => void;
}
const BannerContext = createContext<IBannerContext>({
  addBanner: () => {},
});

export const BannerProvider = ({ children }: React.PropsWithChildren) => {
  const [banners, setBanners] = useState<TBanner[]>([]);
  const addBanner = (banner: TBanner) => {
    if (!banner) return;
    setBanners([...banners, banner]);
  };
  return (
    <BannerContext.Provider value={{ addBanner }}>
      {children}
    </BannerContext.Provider>
  );
};

const useMyContext = () => useContext(BannerContext);
export default BannerProvider;
{
  useMyContext;
}
