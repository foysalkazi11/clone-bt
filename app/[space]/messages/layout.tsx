"use client";

import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import Message from "./partials/Message.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faSearch } from "@fortawesome/pro-regular-svg-icons";
import { useParams } from "next/navigation";

const MessagesLayout = ({ children }: { children: React.ReactNode }) => {
  const params = useParams<{ receiverId: string }>();
  return (
    <SpaceWrapper>
      {params.receiverId && children}
      <div>
        <Actionbar title="Direct Messages">
          <IconButton icon={faSearch} />
        </Actionbar>
        <section className="mt-10">
          {[...new Array(10)].map((_, i) => (
            <Message key={i} />
          ))}
        </section>
      </div>
    </SpaceWrapper>
  );
};

export default MessagesLayout;
