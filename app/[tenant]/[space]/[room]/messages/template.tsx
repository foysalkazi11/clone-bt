"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import { useParams } from "next/navigation";
import React, { Fragment, useState } from "react";
import createNumArray from "utils/arrar/createNumArray";
import Message from "app/[tenant]/[space]/[room]/messages/partials/Message.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";

const MessageList = () => {
  const params = useParams<Params>();
  const [showAll, setShowAll] = useState(false);
  const { data, loading } = useQuery(GET_CONVERSATION, {
    variables: {
      input: {
        space: showAll ? "home" : params.space ?? "",
        room: showAll ? "" : params.room !== "room" ? params.room : "",
        limit: 10,
        nextToken: "",
      },
    },
    fetchPolicy: "network-only",
  });
  return (
    <Fragment>
      <Actionbar title="Direct Messages">
        <div className="flex ai-center mr-20">
          <Togglebutton
            onChange={(e) => {
              setShowAll(e.target.checked);
            }}
          />
        </div>
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <section className="mt-10">
        {loading ? (
          <MessagesLayoutSkeleton />
        ) : (
          data?.listChatsUsers.participants.map((conversation, i) => (
            <Message key={i} {...conversation} />
          ))
        )}
      </section>
    </Fragment>
  );
};

export default MessageList;

const MessagesLayoutSkeleton = () =>
  createNumArray(5).map((num) => <Message.Skeleton key={num} />);
