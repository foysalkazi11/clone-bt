"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";
import Message from "./partials/Message.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSearch } from "@fortawesome/pro-regular-svg-icons";
import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_CONVERSATION } from "@graphql/message.graphql";
import Link from "next/link";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";

const MessagesLayout = ({ children }: { children: React.ReactNode }) => {
  const params = useParams<{ space: string; receiverId: string }>();
  const navigation = useNavigation();
  const { data } = useQuery(GET_CONVERSATION, {
    variables: {
      space: params.space,
      nextToken: "",
    },
  });
  return (
    <SpaceWrapper>
      {params.receiverId && children}
      <div>
        <Actionbar title="Direct Messages">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
        <section className="mt-10">
          {data?.listChatsUsers.participants.map((conversation, i) => (
            <Link
              href={navigation.toSpace({
                page: "messages",
                extension: [conversation.user?._id!],
                queryParams: {
                  user: conversation?.user?.displayName ?? "Unknown",
                },
              })}
              key={i}
            >
              <Message key={i} {...conversation} />
            </Link>
          ))}
        </section>
      </div>
    </SpaceWrapper>
  );
};

export default MessagesLayout;
