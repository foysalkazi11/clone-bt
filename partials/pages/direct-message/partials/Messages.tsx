import React from "react";
import Message, { Conversation } from "./Message.component";
import createNumArray from "utils/arrar/createNumArray";

interface MessagesProps {
  loading: boolean;
  conversations: Conversation[];
  /** Only for Admin */
  isAdmin?: boolean;
}
const Messages = (props: MessagesProps) => {
  const { loading, conversations, isAdmin } = props;
  return (
    <section className="mt-10">
      {loading ? (
        <MessagesLayoutSkeleton />
      ) : (
        conversations.map((conversation, i) => (
          <Message key={i} {...conversation} isAdmin={isAdmin} />
        ))
      )}
    </section>
  );
};

export default Messages;

const MessagesLayoutSkeleton = () =>
  createNumArray(5).map((num) => <Message.Skeleton key={num} />);
