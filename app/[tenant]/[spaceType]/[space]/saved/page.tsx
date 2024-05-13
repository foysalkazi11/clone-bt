"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import Mention from "./partials/Mention.component";
import React from "react";
import { useQuery } from "@apollo/client";
import { useSpace } from "hooks/useSpace";
import { GET_SAVED_MESSAGES } from "@graphql/saved.graphql";

const SavedPage = () => {
  const { id: space } = useSpace();
  const { data } = useQuery(GET_SAVED_MESSAGES, {
    variables: {
      input: {
        limit: 10,
        space,
      },
    },
  });
  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Saved Messages">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
        {data?.listPinMessages.items.map((mention, i) => (
          <Mention key={i} {...mention} />
        ))}
      </div>
    </SpaceWrapper>
  );
};

export default SavedPage;
