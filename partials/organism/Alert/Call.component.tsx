"use client";
import React from "react";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useNotifications } from "context/Notifications.Context";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import { useUser } from "context/Auth.context";
import { ChatFragment } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTimer } from "@fortawesome/pro-regular-svg-icons";

import styles from "./Call.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";

interface Call {
  meetId: string;
  meetName: string;
  userList?: Array<{
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    email?: string | null;
  }>;
}
interface CallProps {
  calling: boolean;
  onJoin: () => void;
  onJoining: () => void;
  onReject: () => void;
}
const Call = (props: CallProps) => {
  const { calling, onJoin, onJoining, onReject } = props;
  const { id } = useUser();
  const remainingUsers = USERS!.filter((user) => user._id !== id);
  return (
    <Modal show={calling} width={400} height={200} className={styles.call}>
      <header className={styles.call__header}>
        <h3>
          <Icon icon={faTimer} />
          Invited to Meet
        </h3>
        <IconButton
          variant="primary"
          icon={faTimes}
          size={24}
          onClick={onReject}
        />
      </header>
      <section className={styles.call__users}>
        <span>
          <AvatarGrid participants={remainingUsers} />
        </span>
        <p>{remainingUsers.map((user) => user.displayName).join(", ")}</p>
      </section>
      <footer className={styles.call__actions}>
        <button onClick={onReject}>Can&apos;t Join</button>
        <button onClick={onJoining}>Joining Soon</button>
        <button onClick={onJoin}>Join Now</button>
      </footer>
    </Modal>
  );
};

export default Call;

const USERS: ChatFragment["userList"] = [
  {
    _id: "6776d4f2ba1d55e5ed3050c1",
    displayName: "gabriel",
    email: "gabriel@blending101.com",
    __typename: "UserProfile",
  },
  {
    _id: "677764da41b2f14d2d68dbdd",
    displayName: "foysalkazi11",
    email: "foysalkazi11@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "677769a155a0601d75bcde6c",
    displayName: "badhonkhanbk007",
    email: "badhonkhanbk007@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "67776b6505cdb616a3029c58",
    displayName: "wahidhoquee",
    email: "wahidhoquee@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "677a5e6e0e4b5d497e4534b4",
    displayName: "jubel8180",
    email: "jubel8180@gmail.com",
    __typename: "UserProfile",
  },
];
