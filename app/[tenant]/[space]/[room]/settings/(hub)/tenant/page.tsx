"use client";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import participants from "@atomic/pages/participants";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React, { use, useState } from "react";
import routes from "routes";
import TenantProfile from "./partials/profile/TenantProfile.component";
import Subscription from "./partials/subscription/Subscription.compoent";
import RoleAccessSettings from "./partials/integrations/RoleAccessSettings.component";
const Menu = ["Profile", "Subscription", "Roles"] as const;

const TenantPage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("Profile");
  const router = useRouter();
  const { toSpace } = useNavigation();
  const participants = toSpace({
    spaceType: params?.spaceType as string,
    space: params?.space as string,
    page: routes.library.participants,
  });
  return (
    <SettingPageWrapper
      headerProps={{ onClose: () => router.push(participants) }}
    >
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
        variant="outlined"
        size="normal"
        menus={Menu}
        value={tabValue}
        setTabValue={setTabValue}
      >
        <TabContent id="Profile" value={tabValue} className="mt-12">
          <TenantProfile params={params} />
        </TabContent>
        <TabContent id="Subscription" value={tabValue} className="mt-12">
          <Subscription />
        </TabContent>
        <TabContent id="Roles" value={tabValue} className="mt-12">
          <RoleAccessSettings />
        </TabContent>
      </TabMenu>
    </SettingPageWrapper>
  );
};

export default TenantPage;
