"use client";
import Participants from "./members/page";
import Access from "./access/page";
import React, { Fragment, useState } from "react";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faUsersGear } from "@fortawesome/pro-regular-svg-icons";
import ToggleMenu, { TActive } from "./partials/ToggleMenu";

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
        <div className="settings__container">
          <ToggleMenu active={active} setActive={setActive} />
          {active === "Participants" && <Participants spaceSlug={""} />}
          {active === "Access" && <Access />}
        </div>
      </div>
      {/* <Participants spaceSlug="" /> */}
    </Fragment>
  );
};

export default AdminParticipant;
