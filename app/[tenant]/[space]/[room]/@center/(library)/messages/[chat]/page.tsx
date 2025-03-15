"use client";
import React, { Fragment } from "react";

import { useParams, useSearchParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useQuery } from "@apollo/client";
import UserMessageHeader from "@atomic/organism/Threads/partials/UserMessageHeader.component";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import { GET_CHAT_INFO } from "@graphql/direct-message.graphql";

const Stream = () => {
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";

  const { chat } = useParams<Params>();
  const { data } = useQuery(GET_CHAT_INFO, {
    variables: {
      chatId: chat,
    },
  });

  return (
    <Fragment>
      <UserMessageHeader
        users={data?.getAChatInfo.userList || []}
        memberName={data?.getAChatInfo.chatUserName!}
      />
      <Categories />
      {type === "CONTENTS" ? <Contents /> : <MessageThread />}
    </Fragment>
  );
};

export default Stream;
