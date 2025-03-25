"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import { useRouter, useParams, usePathname } from "next/navigation";
import React, { Fragment, useState } from "react";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import TippyTooltip from "library/tippy";
import Messages from "./partials/Messages";
import { faUserPlus } from "@fortawesome/pro-regular-svg-icons";
import { FileBundleSortEnum } from "@type/graphql";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";

import styles from "./index.module.scss";
import AddGroup from "@atomic/organism/AddGroup/AddGroup.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const ConversationPage = () => {
  const params = useParams<Params & { profile?: string }>();
  const pathname = usePathname();
  const router = useRouter();
  const navigate = useNavigation();

  const [showAll, setShowAll] = useState(false);
  const [showUnread, setShowUnread] = useState(false);
  const [showAddParticipant, setShowAddParticipant] = useState(false);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  const { data, loading } = useQuery(GET_CONVERSATION, {
    variables: {
      input: {
        space: showAll ? "home" : (params.space ?? ""),
        room: showAll ? "" : params.room !== "room" ? params.room : "",
        limit: 10,
        notSeenOnly: showUnread,
        nextToken: "",
      },
    },
    onCompleted(data) {
      if (params.profile) return;
      const { chatId } = data.listChatData.participants[0];
      if (!chatId) return;
      if (!params?.chat) {
        navigate.replace(
          navigate.toSpace({
            keepContext: true,
            page: routes.library.messages,
            extension: [chatId],
          }),
        );
      }
    },
  });

  return (
    <Fragment>
      <AddGroup
        skipUserSearch
        show={showAddParticipant}
        hideModal={() => setShowAddParticipant(false)}
      />
      <Actionbar title="Direct Messages">
        <IconButton
          variant="outline"
          icon={faUserPlus}
          className="mr-2"
          onClick={() => setShowAddParticipant(true)}
        />
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <header className={styles.actions}>
        <Checkbox
          label="Unread"
          checked={showUnread}
          onChange={(e) => setShowUnread(e.target.checked)}
        />
        <Checkbox
          label="All Spaces"
          checked={showAll}
          onChange={(e) => setShowAll(e.target.checked)}
        />
        <SortBy sortBy={sortBy} onChange={setSortBy} />
      </header>

      <Messages
        loading={loading}
        conversations={data?.listChatData.participants || []}
      />
    </Fragment>
  );
};

export default ConversationPage;
