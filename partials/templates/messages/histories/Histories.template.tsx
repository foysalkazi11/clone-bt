"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GET_CONVERSATION } from "@graphql/direct-message.graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { Fragment } from "react";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import createNumArray from "utils/arrar/createNumArray";
import routes from "routes";
import Message from "app/[tenant]/[space]/[room]/messages/partials/Message.component";

const MessageList = () => {
  const params = useParams<Params>();
  const navigation = useNavigation();
  const { data, loading } = useQuery(GET_CONVERSATION, {
    variables: {
      input: {
        space: params.space ?? "",
        room: params.room !== "room" ? params.room : "",
        limit: 10,
        nextToken: "",
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Direct Messages">
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <section className="mt-10">
        {loading ? (
          <MessagesLayoutSkeleton />
        ) : (
          data?.listChatsUsers.participants.map((conversation, i) => (
            <Link
              href={navigation.toSpace({
                page: routes.library.messages,
                // extension: [conversation.receiverInfo?._id!],
                // queryParams: {
                //   [SearchParams.MEMBER_NAME]:
                //     conversation.receiverInfo?.displayName ?? "Unknown",
                // },
              })}
              key={i}
            >
              <Message key={i} {...conversation} />
            </Link>
          ))
        )}
      </section>
    </Fragment>
  );
};

export default MessageList;

const MessagesLayoutSkeleton = () =>
  createNumArray(5).map((num) => <Message.Skeleton key={num} />);
