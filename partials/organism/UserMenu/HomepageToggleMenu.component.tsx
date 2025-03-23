"use client";
import { useTenant } from "context/Tenant.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams } from "next/navigation";

const HomepageToggleMenu = () => {
  const { id, homepageView, toggleHomePageView } = useTenant();
  const params = useParams();
  const isMd = useMediaQuery("md");

  if (params?.space || isMd) return null;

  return (
    <div className="flex items-center gap-4">
      <p
        onClick={toggleHomePageView}
        className={`flex items-center justify-center w-[170px] h-[36px] rounded cursor-pointer ${homepageView === "Discovery" ? "bg-[var(--background-dark)] text-primary" : ""}`}
      >
        Discovery
      </p>
      <p
        onClick={toggleHomePageView}
        className={` flex items-center justify-center w-[170px] h-[36px] rounded cursor-pointer ${homepageView === "Dashboard" ? "bg-[var(--background-dark)] text-primary" : ""}`}
      >
        Dashboard
      </p>
    </div>
  );
};

export default HomepageToggleMenu;
