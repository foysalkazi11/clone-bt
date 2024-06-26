"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { GET_CONVERSATION } from "@graphql/message.graphql";
import Message from "app/[tenant]/[spaceType]/[space]/(thread)/(stream)/messages/partials/Message.component";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { Fragment } from "react";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import createNumArray from "utils/arrar/createNumArray";

const MessageList = () => {
  const params = useParams<{ space: string; receiverId: string }>();
  const navigation = useNavigation();
  const { data, loading } = useQuery(GET_CONVERSATION, {
    variables: {
      space: params.space,
      nextToken: "",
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
                page: "messages",
                extension: [conversation.user?._id!],
                queryParams: {
                  [SearchParams.MEMBER_NAME]:
                    conversation?.user?.displayName ?? "Unknown",
                },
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
