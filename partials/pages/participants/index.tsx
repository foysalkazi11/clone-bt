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
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import MentionInput from "@atomic/organism/Mention/Mention.component";
import { useLazyQuery, useQuery } from "@apollo/client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import {
  CHECK_CONVERSATION_EXISTENCE,
  GET_CHAT_USERS,
} from "@graphql/direct-message.graphql";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { set } from "lodash";
import { ChatHistoryEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import AddGroup from "@atomic/organism/AddGroup/AddGroup.component";

type Panels = "ParticipantList" | "InviteParticipant";

const ParticipantsPage = ({
  params,
  searchParams,
  children,
}: PageProps & { children?: React.ReactNode }) => {
  const [panel, setPanel] = useState<Panels>("ParticipantList");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddParticipant, setShowAddParticipant] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const router = useRouter();
  const pathname = usePathname();
  const { slug: roomId = "", isRoom, isPrivate } = useRoom();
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
      className="mr-10"
    />
  );

  const isPrivateRoom = roomId && isPrivate;
  return (
    <Fragment>
      <AddGroup
        show={showAddParticipant}
        hideModal={() => setShowAddParticipant(false)}
      />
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
        {profile && (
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
