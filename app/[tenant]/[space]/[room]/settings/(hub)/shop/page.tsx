"use client";
import React, { useState } from "react";
import { faBagShopping } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useFitContext } from "context/Fit.context";
import { FEATURE_KEYS } from "constants/featureKeys";
import { useParams } from "next/navigation";
import { ProductList } from "./partials/products/ProductList.component";
import { CampaignList } from "./partials/campaigns/CampaignList.component";
import { OrderList } from "./partials/orders/OrderList.component";
import { PrintifyConnect } from "./partials/printify/PrintifyConnect.component";
import { PrintifyImport } from "./partials/printify/PrintifyImport.component";

const Menu = ["Products", "Campaigns", "Orders", "Printify", "Import"] as const;
type TTab = (typeof Menu)[number];

const ShopPage = (): React.ReactElement => {
  const { getFeatureAccess } = useFitContext();
  const params = useParams() as Params;
  const [tab, setTab] = useState<TTab>("Products");

  // Section gating — 'hide' means tenant has no shop module at all
  if (getFeatureAccess(FEATURE_KEYS.MOD_SHOP) === "hide") {
    return (
      <SettingPageWrapper headerProps={{ middleIcon: faBagShopping, middleText: "Shop" }}>
        <div style={{ padding: 32, color: "#6b7280", textAlign: "center" }}>
          Shop is not available on your current plan.
        </div>
      </SettingPageWrapper>
    );
  }

  return (
    <SettingPageWrapper headerProps={{ middleIcon: faBagShopping, middleText: "Shop" }}>
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
        variant="outlined"
        size="normal"
        menus={Menu}
        value={tab}
        setTabValue={setTab}
      >
        <TabContent id="Products" value={tab} className="mt-12">
          <ProductList params={params} />
        </TabContent>

        <TabContent id="Campaigns" value={tab} className="mt-12">
          <CampaignList params={params} />
        </TabContent>

        <TabContent id="Orders" value={tab} className="mt-12">
          <OrderList params={params} />
        </TabContent>

        <TabContent id="Printify" value={tab} className="mt-12">
          <PrintifyConnect params={params} onConnected={() => setTab("Import")} />
        </TabContent>

        <TabContent id="Import" value={tab} className="mt-12">
          <PrintifyImport params={params} />
        </TabContent>
      </TabMenu>
    </SettingPageWrapper>
  );
};

export default ShopPage;
