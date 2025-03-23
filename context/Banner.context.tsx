"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { useRouter } from "next/navigation";
import React, { createContext, useCallback, useContext, useState } from "react";
import ReactDOM from "react-dom";

type TBanner = {
  id: string;
  title: string;
  description: string;
  icon?: TFontawesomeIcon;
  variant: "success" | "error" | "warning";
  options?: {
    autoclose?: boolean;
    timeout?: number;
  };
  actions?: {
    label: string;
    handler: () => void | string;
  }[];
  onAction?: () => void;
  onClose?: () => void;
};
type TypeHomePageView = "Discovery" | "Dashboard";
interface IBannerContext {
  addBanner: (banner: TBanner) => void;
  removeBanner: (id: string) => void;
  homepageView: TypeHomePageView;
  toggleHomePageView: () => void;
}
const BannerContext = createContext<IBannerContext>({
  addBanner: () => {},
  removeBanner: () => {},
  homepageView: "Discovery",
  toggleHomePageView: () => {},
});

export const BannerProvider = ({ children }: React.PropsWithChildren) => {
  const [banners, setBanners] = useState<TBanner[]>([]);
  const [homepageView, setHomePageView] =
    useState<TypeHomePageView>("Dashboard");
  const toggleHomePageView = () => {
    setHomePageView(homepageView === "Discovery" ? "Dashboard" : "Discovery");
  };

  const addBanner = useCallback(
    (banner: TBanner) => {
      console.log(banner);
      if (!banner) return;
      if (banners.some((b) => b.id === banner.id)) return;
      setBanners([...banners, banner]);
    },
    [banners],
  );

  const removeBanner = (id: string) => {
    setBanners(banners.filter((banner) => banner.id !== id));
  };
  return (
    <BannerContext.Provider
      value={{ addBanner, removeBanner, homepageView, toggleHomePageView }}
    >
      <BannerPortal banners={banners} removeBanner={removeBanner} />
      {children}
    </BannerContext.Provider>
  );
};

export const useBanner = () => useContext(BannerContext);
export default BannerProvider;

interface BannerProps {
  banners: TBanner[];
  removeBanner: (id: string) => void;
}
const BannerPortal: React.FC<BannerProps> = (bannerProps) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);
  return mounted
    ? ReactDOM.createPortal(
        <Banner {...bannerProps} />,
        document?.getElementById("banner-portal")!,
      )
    : null;

  // // if (!bannerProps || bannerProps.banners.length === 0) return null;

  // const modalEl = window.document?.getElementById("banner-portal");
  // if (!modalEl) return null;
  // return ReactDOM.createPortal(<Banner {...bannerProps} />, modalEl!);
};

const Banner = (props: BannerProps) => {
  const { banners, removeBanner } = props;
  const router = useRouter();
  return (
    <ul>
      {banners.map((banner) => (
        <li key={banner.id} className="banner">
          <div className="banner__main">
            <Icon
              icon={banner?.icon || faInfoCircle}
              size={30}
              className="banner__icon ml-5"
            />
            <div className="banner__content">
              <h3>{banner.title}</h3>
              <p>{banner.description}</p>
            </div>
            <div className="banner__actions">
              {banner.actions?.map((action) => (
                <button
                  key={action.label}
                  className="banner__action"
                  onClick={() =>
                    typeof action.handler === "string"
                      ? router.push(action.handler)
                      : action.handler()
                  }
                >
                  {action.label}
                </button>
              ))}
              <button className="ml-5" onClick={() => removeBanner(banner.id)}>
                <Icon icon={faTimes} size={28} color="grey" />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};
