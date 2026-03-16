"use client";
import React, { Fragment, use, useState } from "react";
import styles from "./index.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar, {
  ActionbarProps,
} from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faTimes,
  faUserGear,
  faUserPlus,
} from "@fortawesome/pro-regular-svg-icons";
import ParticipantList from "./partials/ParticipantList.component";
import InviteUser from "./partials/InviteUser.component";
import { useRoom } from "context/Room.context";
import { usePathname, useRouter } from "next/navigation";
import routes from "routes";
import useDebounce from "hooks/useDebounce";
import AddGroup from "@atomic/organism/AddGroup/AddGroup.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import useNavigation from "hooks/useNavigation";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { RoleAccessEnum } from "@type/graphql";

type Panels = "ParticipantList" | "InviteParticipant";

const ParticipantsPage = (props: AppPageProps & {
  children?: React.ReactNode;
  actionBarProps?: ActionbarProps;
  icon?: TFontawesomeIcon;
}) => {
  const params = props.params != null
    ? (props.params instanceof Promise ? use(props.params) : props.params as Params)
    : ({} as Params);
  const searchParams = props.searchParams != null
    ? (props.searchParams instanceof Promise ? use(props.searchParams) : props.searchParams as Record<string, string>)
    : {};
  const { icon, actionBarProps = {} } = props;
  const [panel, setPanel] = useState<Panels>("ParticipantList");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddParticipant, setShowAddParticipant] = useState(false);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const router = useRouter();
  const navigate = useNavigation();
  const { currentLibraryAccess } = useUserRoleAccess();

  const { slug: roomId = "", isPrivate } = useRoom();
  const profile = params?.profile ?? searchParams?.profile;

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
      className="mr-2"
    />
  );

  const isPrivateRoom = roomId && isPrivate;
  return (
    <Fragment>
      <AddGroup
        show={showAddParticipant}
        hideModal={() => setShowAddParticipant(false)}
      />
      <Actionbar
        title={
          panel === "InviteParticipant" ? "Invite Participants" : "Participants"
        }
        hasSearch
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
        {...actionBarProps}
      >
        {!profile &&
          !params.chat &&
          panel === "ParticipantList" &&
          currentLibraryAccess.participants === RoleAccessEnum.Create &&
          (!roomId ? inviteUserBtn : isPrivateRoom ? inviteUserBtn : null)}
        {!profile && panel === "InviteParticipant" && (
          <IconButton
            onClick={() => updatePanel("ParticipantList")}
            variant="outline"
            icon={faTimes}
          />
        )}
        {params.chat && (
          <IconButton
            icon={faUserPlus}
            variant="outline"
            onClick={() => {
              setShowAddParticipant(true);
            }}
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
