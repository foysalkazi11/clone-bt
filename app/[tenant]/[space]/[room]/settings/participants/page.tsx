"use client";
import Participants from "./members";
import Access from "./access";
import Admin from "./partials/Admin";
import React, { Fragment, useState } from "react";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faUsersGear } from "@fortawesome/pro-regular-svg-icons";
import ToggleMenu from "./partials/ToggleMenu";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";

type TActive = "Participants" | "Access" | "Admin";

const AdminParticipant = () => {
  const params = useParams<Params>();
  const router = useRouter();
  const navigate = useNavigation();
  const [active, setActive] = useState<TActive>("Participants");
  const participants = navigate.toSpace({
    spaceType: params?.spaceType as string,
    space: params?.space as string,
    page: routes.library.participants,
  });
  return (
    <Fragment>
      <AdminHeader
        middleText="Participants"
        middleIcon={faUsersGear}
        onClose={() => router.push(participants)}
      />
      <div className="settings">
        <div className="settings__container ">
          <TabMenu
            menus={["Participants", "Access", "Admin"]}
            value={active}
            setTabValue={setActive}
            variant="outlined"
            size="normal"
            containerStyle={{
              margin: "none",
              padding: "2rem 0",
              width: "100%",
              border: "none",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            childrenContainerStyle={{
              marginTop: "0",
              padding: "0",
            }}
          >
            <TabContent id="Participants" value={active}>
              <Participants spaceSlug={""} />
            </TabContent>
            <TabContent id="Access" value={active}>
              <Access />
            </TabContent>
            <TabContent id="Admin" value={active}>
              <Admin />
            </TabContent>
          </TabMenu>
          {/* <ToggleMenu active={active} setActive={setActive} /> */}
          {/* {active === "Participants" && <Participants spaceSlug={""} />}
          {active === "Access" && <Access />} */}
        </div>
      </div>
    </Fragment>
  );
};

export default AdminParticipant;
