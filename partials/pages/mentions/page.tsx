"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import Mention from "./partials/Mention.component";
import React from "react";
import { useQuery } from "@apollo/client";
import { GET_MENTIONS } from "@graphql/mentions.graphql";
import { useSpace } from "context/Space.context";
import createNumArray from "utils/arrar/createNumArray";
import { useRoom } from "context/Room.context";
const numberArray = createNumArray(5);

type TMentions = {
  showTopBar?: boolean;
};
const Mentions = ({ showTopBar = true }: TMentions) => {
  const { id: space } = useSpace();
  const { slug: room } = useRoom();

  const { data, loading } = useQuery(GET_MENTIONS, {
    variables: {
      input: {
        limit: 10,
        space,
        room,
      },
    },
  });

  return (
    <SpaceWrapper>
      {showTopBar && (
        <Actionbar title="Mentions">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
      )}

      {loading ? (
        <SavedPageSkeleton />
      ) : (
        data?.listMentions.items.map((mention, i) => (
          <Mention key={i} {...mention} />
        ))
      )}
    </SpaceWrapper>
  );
};

const SavedPageSkeleton = () =>
  numberArray.map((num) => <Mention.Skeleton key={num} />);

export default Mentions;
