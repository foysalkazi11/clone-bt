'use client';
import React, { useState } from 'react';
import { faBagShopping } from '@fortawesome/pro-light-svg-icons';
import SettingPageWrapper from '@atomic/organism/Wrapper/SettingPageWrapper.component';
import { TabMenu, TabContent } from '@atomic/ui/menu/toggle/Tabmenu.component';
import { useFitContext } from 'context/Fit.context';
import { FEATURE_KEYS } from 'constants/featureKeys';
import { SpaceProductAssign } from './partials/SpaceProductAssign.component';
import { SpaceCampaigns } from './partials/SpaceCampaigns.component';

const Menu = ['Products', 'Campaigns'] as const;
type TTab = (typeof Menu)[number];

const SpaceShopPage = (): React.ReactElement => {
  const { getFeatureAccess } = useFitContext();
  const [tab, setTab] = useState<TTab>('Products');

  if (getFeatureAccess(FEATURE_KEYS.MOD_SHOP) === 'hide') {
    return (
      <SettingPageWrapper headerProps={{ middleIcon: faBagShopping, middleText: 'Space Shop' }}>
        <div style={{ padding: 32, color: '#6b7280', textAlign: 'center' }}>
          Shop is not available on your current plan.
        </div>
      </SettingPageWrapper>
    );
  }

  return (
    <SettingPageWrapper headerProps={{ middleIcon: faBagShopping, middleText: 'Space Shop' }}>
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
          <SpaceProductAssign />
        </TabContent>

        <TabContent id="Campaigns" value={tab} className="mt-12">
          <SpaceCampaigns />
        </TabContent>
      </TabMenu>
    </SettingPageWrapper>
  );
};

export default SpaceShopPage;
