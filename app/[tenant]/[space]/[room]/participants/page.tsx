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
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import { debounce } from "utils/debounce";
import useDebounce from "hooks/useDebounce";

type Panels = "ParticipantList" | "InviteParticipant";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const [panel, setPanel] = useState<Panels>("ParticipantList");
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const router = useRouter();
  const { slug: roomId = "", isRoom, isPrivate } = useRoom();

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
      className="mr-10"
    />
  );

  const isPrivateRoom = roomId && isPrivate;

  return (
    <Fragment>
      <Actionbar title="Participants" hasSearch>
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
        {panel !== "InviteParticipant" && (
          <Searchbox
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onReset={() => setSearchTerm("")}
          />
        )}
      </Actionbar>
      <div className={styles.wrapper}>
        {panel === "ParticipantList" && (
          <ParticipantList searchTerm={debouncedSearchTerm} />
        )}
        {panel === "InviteParticipant" && <InviteUser />}
      </div>
    </Fragment>
  );
};

export default ParticipantsPage;
