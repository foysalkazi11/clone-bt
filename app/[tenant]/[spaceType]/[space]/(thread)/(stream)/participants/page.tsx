"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faTimes,
  faUserGear,
  faUserPlus,
} from "@fortawesome/pro-regular-svg-icons";
import ParticipantList from "./partials/ParticipantList.component";
import InviteUser from "./partials/InviteUser.component";
import { useRoom } from "context/Room.context";
import { useRouter } from "next/navigation";
import routes from "routes";

type Panels = "ParticipantList" | "InviteParticipant";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const [panel, setPanel] = useState<Panels>("ParticipantList");
  const { slug: roomId = "", isRoom, isPrivate } = useRoom();
  const router = useRouter();

  const updatePanel = (panel: Panels) => {
    setPanel(panel);
  };

  const isTenant = params?.space == "home";
  // let participantsRoute = routes.settings.space.participants;
  // if (params?.space !== "home") {
  //   participantsRoute = participantsRoute + `?space=${params.space}`;
  // }

  const handleChangeView = () => {
    if (isTenant) {
      router.push(routes.settings.space.participants);
    } else {
      updatePanel("InviteParticipant");
    }
  };

  const inviteUserBtn = (
    <IconButton
      onClick={handleChangeView}
      variant="outline"
      icon={isTenant ? faUserGear : faUserPlus}
    />
  );

  const isPrivateRoom = roomId && isPrivate;

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar
          title="Participants"
          onSearch={panel === "InviteParticipant" ? undefined : () => {}}
        >
          {/* {panel === "ParticipantList" && inviteUserBtn} */}
          {panel === "ParticipantList" &&
            (!roomId ? inviteUserBtn : isPrivateRoom ? inviteUserBtn : null)}
          {panel === "InviteParticipant" && (
            <IconButton
              onClick={() => updatePanel("ParticipantList")}
              variant="outline"
              icon={faTimes}
            />
          )}
        </Actionbar>
        <div className={styles.wrapper}>
          {panel === "ParticipantList" && <ParticipantList />}
          {panel === "InviteParticipant" && <InviteUser />}
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ParticipantsPage;
