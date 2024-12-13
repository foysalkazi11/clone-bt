import { useQuery, useLazyQuery } from "@apollo/client";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import {
  GET_CHAT_USERS,
  CHECK_CONVERSATION_EXISTENCE,
} from "@graphql/direct-message.graphql";
import { ChatHistoryEnum } from "@type/graphql";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import routes from "routes";
import MentionInput from "../Mention/Mention.component";

import styles from "./AddGroup.module.scss";

type AddGroupProps = {
  skipUserSearch?: boolean;
};
const AddGroup = (props: ModalProps & AddGroupProps) => {
  const { skipUserSearch } = props;
  const { profile } = useParams<{ profile: string }>();

  const [users, setUsers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [keepHistory, setKeepHistory] = useState<ChatHistoryEnum>(
    ChatHistoryEnum.None,
  );
  useQuery(GET_CHAT_USERS, {
    variables: {
      chatId: profile,
    },
    skip: skipUserSearch,
    onCompleted(data) {
      setUsers(data.getAChatInfo.userList || []);
    },
  });
  const navigation = useNavigation();
  const { startConversation } = useStartConversation();

  const [checkExistence, { data }] = useLazyQuery(CHECK_CONVERSATION_EXISTENCE);

  const checkExistingGroup = () => {
    checkExistence({
      variables: {
        userIds: users.map((user) => user._id),
      },
    }).then((res) => {
      if (!res.data?.checkExistenceOfAChat) {
        setName(users.map((user) => user.displayName).join(", "));
      }
    });
  };
  return (
    <Modal width={500} {...props}>
      <header className={styles.form__header}>
        <h3>Add Participant</h3>
        <IconButton
          icon={faTimes}
          variant="secondary"
          onClick={props.hideModal}
        />
      </header>
      {!data && (
        <section className={styles.form}>
          <MentionInput selectedUsers={users} setSelectedUsers={setUsers} />
          {/* <Textfield label="Group Name" /> */}
          <button className={styles.form__button} onClick={checkExistingGroup}>
            Next
          </button>
        </section>
      )}
      {data && data?.checkExistenceOfAChat && (
        <section className={styles.form__error}>
          <p>
            Sorry, You already have an existing conversation with these
            participants.
          </p>
          <Link
            className={styles.form__button}
            href={navigation.toSpace({
              page: routes.library.messages,
              extension: [
                data?.checkExistenceOfAChat,
                "conversation",
                routes.library.participants,
              ],
            })}
          >
            Enter
          </Link>
        </section>
      )}
      {data && !data?.checkExistenceOfAChat && (
        <section className={styles.form}>
          <Textfield
            label="Group Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <fieldset className={styles.form__fieldset}>
            <p>Include message history?</p>
            <RadioButton
              options={[
                ChatHistoryEnum.None,
                ChatHistoryEnum.Today,
                ChatHistoryEnum.All,
              ]}
              name="access"
              selected={keepHistory}
              onChange={(e) =>
                setKeepHistory(e.target.value as ChatHistoryEnum)
              }
            />
          </fieldset>
          <button
            className={styles.form__button}
            onClick={() =>
              startConversation(
                users.map((user) => user._id),
                keepHistory,
                profile,
                name,
              )
            }
          >
            Create
          </button>
        </section>
      )}
    </Modal>
  );
};

export default AddGroup;
