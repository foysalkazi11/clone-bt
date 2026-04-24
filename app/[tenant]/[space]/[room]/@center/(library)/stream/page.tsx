"use client";

import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React, { Fragment } from "react";

import { useSearchParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import CommunityCenterPanel from "partials/pages/community/CommunityCenterPanel";

const Stream = () => {
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";
  const { space } = useSpace();
  const isCommunitySpace = space.spaceType === SpaceType.Community;

  if (isCommunitySpace) {
    return <CommunityCenterPanel />;
  }

  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <Categories />
      {type === "CONTENTS" ? <Contents /> : <SpaceThread />}
    </Fragment>
  );
};

export default Stream;
