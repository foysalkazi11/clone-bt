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

const ConversationPage = () => {
  const params = useParams<Params & { profile?: string }>();
  const pathname = usePathname();
  const router = useRouter();

  const [showAll, setShowAll] = useState(false);
  const { data, loading } = useQuery(GET_CONVERSATION, {
    variables: {
      input: {
        space: showAll ? "home" : (params.space ?? ""),
        room: showAll ? "" : params.room !== "room" ? params.room : "",
        limit: 10,
        nextToken: "",
      },
    },
    onCompleted(data) {
      if (params.profile) return;

      const { chatId } = data.listChatData.participants[0];
      router.push(`${pathname}/${chatId}`);
    },
  });

  return (
    <Fragment>
      <Actionbar title="Direct Messages">
        {params.space !== "home" && (
          <div className="flex ai-center mr-20">
            <TippyTooltip content="View All">
              <span>
                <Togglebutton
                  onChange={(e) => {
                    setShowAll(e.target.checked);
                  }}
                />
              </span>
            </TippyTooltip>
          </div>
        )}
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <Messages
        loading={loading}
        conversations={data?.listChatData.participants || []}
      />
    </Fragment>
  );
};

export default ConversationPage;
