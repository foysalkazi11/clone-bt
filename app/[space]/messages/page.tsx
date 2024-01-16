import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";

const MessagePage = () => {
  return (
    <SpaceWrapper>
      <div>
        Messages
        {[...new Array(10)].map((_, i) => (
          <Message key={i} />
        ))}
      </div>
    </SpaceWrapper>
  );
};

const Message = () => {
  return <article>Message</article>;
};

export default MessagePage;
