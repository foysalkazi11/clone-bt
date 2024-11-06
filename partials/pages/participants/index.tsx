"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment, useState } from "react";
import styles from "./index.module.scss";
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
import { useParams, usePathname, useRouter } from "next/navigation";
import routes from "routes";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import useDebounce from "hooks/useDebounce";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";

type Panels = "ParticipantList" | "InviteParticipant";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const [panel, setPanel] = useState<Panels>("ParticipantList");
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const router = useRouter();
  const pathname = usePathname();
  const { slug: roomId = "", isRoom, isPrivate } = useRoom();
  const profile = params?.profile || searchParams?.["chatId"];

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
      <Actionbar title="Participants">
        {/* {panel === "ParticipantList" && inviteUserBtn} */}
        {!profile &&
          panel === "ParticipantList" &&
          (!roomId ? inviteUserBtn : isPrivateRoom ? inviteUserBtn : null)}
        {!profile && panel === "InviteParticipant" && (
          <IconButton
            onClick={() => updatePanel("ParticipantList")}
            variant="outline"
            icon={faTimes}
          />
        )}
        {}
        {/* {panel !== "InviteParticipant" && (
          <Searchbox
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onReset={() => setSearchTerm("")}
          />
        )} */}
        {profile && (
          <Link href={`${pathname}/invite`} className="mr-10">
            <IconButton icon={faUserPlus} variant="outline" />
          </Link>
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
