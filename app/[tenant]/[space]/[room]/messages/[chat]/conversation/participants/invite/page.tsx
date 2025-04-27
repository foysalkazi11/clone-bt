"use client";
import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import MentionInput from "@atomic/organism/Mention/Mention.component";
import { useParams, useRouter } from "next/navigation";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import { useQuery } from "@apollo/client";
import { GET_CHAT_USERS } from "@graphql/direct-message.graphql";
import useStartConversation from "hooks/api/direct-message/useStartConversation";

const InvitePage = () => {
  const { profile } = useParams<{ profile: string }>();
  const [users, setUsers] = useState<any[]>([]);
  useQuery(GET_CHAT_USERS, {
    variables: {
      chatId: profile,
    },
    onCompleted(data) {
      setUsers(data.getAChatInfo.userList || []);
    },
  });
  const { startConversation } = useStartConversation();
  return (
    <Fragment>
      <Actionbar title="Group Message" onBack={() => ""} />
      <section className={styles.form}>
        <MentionInput selectedUsers={users} setSelectedUsers={setUsers} />
        <Textfield label="Group Name" />
        <button
          onClick={() => startConversation(users.map((user) => user._id))}
        >
          Create Group
        </button>
      </section>
    </Fragment>
  );
};

export default InvitePage;
